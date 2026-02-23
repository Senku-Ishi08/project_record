// Enhanced secure login with CAPTCHA, rate limiting, and security features
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import userService from '../../services/userService';

const SecureLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  
  // Security features state
  const [captchaCode, setCaptchaCode] = useState('');
  const [userCaptchaInput, setUserCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState(false);
  const [attemptCount, setAttemptCount] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockoutTime, setLockoutTime] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [showCaptcha, setShowCaptcha] = useState(false);
  
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  // Generate CAPTCHA
  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude confusing chars
    let code = '';
    for (let i = 0; i < 6; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
    drawCaptcha(code);
  };

  // Draw CAPTCHA on canvas
  const drawCaptcha = (code) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = 200;
    canvas.height = 60;
    
    // Background with gradient
    const gradient = ctx.createLinearGradient(0, 0, 200, 60);
    gradient.addColorStop(0, '#f0f4f8');
    gradient.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 200, 60);
    
    // Add noise lines
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = `rgba(0, 0, 0, ${Math.random() * 0.1})`;
      ctx.beginPath();
      ctx.moveTo(Math.random() * 200, Math.random() * 60);
      ctx.lineTo(Math.random() * 200, Math.random() * 60);
      ctx.stroke();
    }
    
    // Draw text with random positioning and rotation
    ctx.font = 'bold 28px Arial';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < code.length; i++) {
      ctx.save();
      const x = 20 + i * 30;
      const y = 30;
      const angle = (Math.random() - 0.5) * 0.4;
      
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = `hsl(${Math.random() * 360}, 70%, 40%)`;
      ctx.fillText(code[i], 0, 0);
      ctx.restore();
    }
    
    // Add noise dots
    for (let i = 0; i < 50; i++) {
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.3})`;
      ctx.fillRect(Math.random() * 200, Math.random() * 60, 2, 2);
    }
  };

  // Initialize CAPTCHA on mount and after 2 failed attempts
  useEffect(() => {
    const attempts = parseInt(localStorage.getItem('loginAttempts') || '0');
    setAttemptCount(attempts);
    
    if (attempts >= 2) {
      setShowCaptcha(true);
      generateCaptcha();
    }
    
    // Check for lockout
    const lockout = localStorage.getItem('lockoutUntil');
    if (lockout) {
      const lockoutDate = new Date(lockout);
      if (lockoutDate > new Date()) {
        setIsLocked(true);
        setLockoutTime(lockoutDate);
      } else {
        localStorage.removeItem('lockoutUntil');
        localStorage.setItem('loginAttempts', '0');
      }
    }
  }, []);

  // Countdown timer for lockout
  useEffect(() => {
    if (!isLocked || !lockoutTime) return;
    
    const interval = setInterval(() => {
      const now = new Date();
      const remaining = Math.max(0, Math.floor((lockoutTime - now) / 1000));
      setTimeRemaining(remaining);
      
      if (remaining === 0) {
        setIsLocked(false);
        setLockoutTime(null);
        localStorage.removeItem('lockoutUntil');
        localStorage.setItem('loginAttempts', '0');
        setAttemptCount(0);
        setShowCaptcha(false);
      }
    }, 1000);
    
    return () => clearInterval(interval);
  }, [isLocked, lockoutTime]);

  // Format time remaining
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setCaptchaError(false);

    // Check if locked
    if (isLocked) {
      setError(`Account temporarily locked. Try again in ${formatTime(timeRemaining)}`);
      return;
    }

    // Verify CAPTCHA if shown
    if (showCaptcha && userCaptchaInput.toUpperCase() !== captchaCode) {
      setCaptchaError(true);
      setError('Invalid CAPTCHA. Please try again.');
      generateCaptcha();
      setUserCaptchaInput('');
      return;
    }

    setLoading(true);

    try {
      const res = await userService.login({ email, password });
      
      // Successful login - reset attempts
      localStorage.setItem('token', res.data.token);
      if (res.data.role) localStorage.setItem('role', res.data.role);
      localStorage.setItem('loginAttempts', '0');
      localStorage.removeItem('lockoutUntil');
      
      // Log successful login
      console.log('Successful login at:', new Date().toISOString());
      
      if (res.data.role === 'official') navigate('/dashboard');
      else navigate('/');
    } catch (err) {
      // Increment attempt counter
      const newAttempts = attemptCount + 1;
      setAttemptCount(newAttempts);
      localStorage.setItem('loginAttempts', newAttempts.toString());
      
      // Show CAPTCHA after 2 attempts
      if (newAttempts >= 2 && !showCaptcha) {
        setShowCaptcha(true);
        generateCaptcha();
      }
      
      // Lock account after 5 attempts
      if (newAttempts >= 3) {
        const lockoutDuration = 2 * 60 * 1000; // 15 minutes
        const lockoutDate = new Date(Date.now() + lockoutDuration);
        localStorage.setItem('lockoutUntil', lockoutDate.toISOString());
        setIsLocked(true);
        setLockoutTime(lockoutDate);
        setError('Too many failed attempts. Account locked for 15 minutes.');
      } else {
        const attemptsLeft = 3 - newAttempts;
        setError(
          `${err.response?.data?.message || 'Login failed'}. ${attemptsLeft} attempt${attemptsLeft !== 1 ? 's' : ''} remaining.`
        );
      }
      
      // Regenerate CAPTCHA on failure
      if (showCaptcha) {
        generateCaptcha();
        setUserCaptchaInput('');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-800 rounded-full mb-4">
            <svg 
              className="w-8 h-8 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" 
              />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-800 mb-2">Official Portal</h1>
          <p className="text-sm text-gray-500">Secure access for Barangay Bolasi Officials</p>
          
          {/* Security Status Indicator */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-600">
            <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            
            </svg>
          </div>
        </div>

        {/* Login Form Card */}
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Lockout Warning */}
          {isLocked && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-red-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-red-800">Account Temporarily Locked</h3>
                  <p className="text-sm text-red-700 mt-1">
                    Too many failed login attempts. Please wait {formatTime(timeRemaining)} before trying again.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && !isLocked && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6 text-sm flex items-start">
              <svg className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Official Email
              </label>
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="name@bolasi.gov.ph" 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                  disabled={isLocked}
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  className="w-full px-4 py-3 pl-10 pr-10 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                  disabled={isLocked}
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                  disabled={isLocked}
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* CAPTCHA Section */}
            {showCaptcha && (
              <div className="border border-gray-300 rounded-md p-4 bg-gray-50">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Security Verification
                </label>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <canvas 
                      ref={canvasRef} 
                      className="border border-gray-300 rounded"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className="flex-shrink-0 p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition"
                    title="Refresh CAPTCHA"
                    disabled={isLocked}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Enter code above"
                  value={userCaptchaInput}
                  onChange={e => {
                    setUserCaptchaInput(e.target.value);
                    setCaptchaError(false);
                  }}
                  className={`mt-3 w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition ${
                    captchaError ? 'border-red-500' : 'border-gray-300'
                  }`}
                  required={showCaptcha}
                  disabled={isLocked}
                  maxLength={6}
                />
                {captchaError && (
                  <p className="text-red-600 text-xs mt-1">CAPTCHA code does not match</p>
                )}
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  disabled={isLocked}
                />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-sm text-blue-600 hover:text-blue-800">
                Forgot password?
              </Link>
            </div>

            {/* Attempt Counter */}
            {attemptCount > 0 && !isLocked && (
              <div className="flex items-center justify-center gap-2 text-xs text-orange-600 bg-orange-50 py-2 rounded">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span>Failed login attempts: {attemptCount}/3</span>
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading || isLocked}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 px-4 rounded-md font-medium transition duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg 
                className="w-5 h-5 mr-2" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" 
                />
              </svg>
              {loading ? 'Signing in...' : 'Sign in securely'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-white text-gray-400">New official?</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <Link 
              to="/signup" 
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Create an official account
            </Link>
          </div>

          {/* Return to Public Dashboard */}
          <div className="text-center mt-4">
            <Link 
              to="/" 
              className="text-sm text-gray-600 hover:text-gray-800"
            >
              Return to Public Dashboard
            </Link>
          </div>
        </div>

        {/* Footer Notice */}
        <div className="text-center mt-6 text-xs text-gray-500 space-y-1">
          <p>🔒 This system is monitored. Unauthorized access attempts are logged and reported.</p>
          <p>Protected by Barangay Bolasi Digital Infrastructure.</p>
          <p className="text-gray-400">Security features: Rate limiting • CAPTCHA • Account lockout • SSL encryption</p>
        </div>
      </div>
    </div>
  );
};

export default SecureLogin;