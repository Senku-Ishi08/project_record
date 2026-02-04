const User = require('../models/UserModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { sendVerificationEmail, generateVerificationCode } = require('../config/emailConfig');

// Store verification codes temporarily (use Redis in production)
const verificationCodes = new Map();

// Clean up expired codes every 15 minutes
setInterval(() => {
  const now = Date.now();
  for (const [email, data] of verificationCodes.entries()) {
    if (now > data.expiresAt) {
      verificationCodes.delete(email);
    }
  }
}, 15 * 60 * 1000);

const generateToken = (id, role) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not defined in environment variables');
  }
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

// @desc    Send verification code to email
// @route   POST /api/users/signup/send-code
// @access  Public
const sendVerificationCode = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Generate and store verification code
    const code = generateVerificationCode();
    verificationCodes.set(email, {
      code,
      expiresAt: Date.now() + 10 * 60 * 1000 // 10 minutes
    });

    console.log(`Verification code for ${email}: ${code}`); // For testing

    // Send email
    await sendVerificationEmail(email, code);

    res.json({ message: 'Verification code sent to email' });
  } catch (error) {
    console.error('Send code error:', error);
    res.status(500).json({ message: 'Failed to send verification code' });
  }
};

// @desc    Verify code and register user
// @route   POST /api/users/signup/verify
// @access  Public
const verifyAndRegister = async (req, res) => {
  try {
    const { name, email, password, code, role = 'official' } = req.body;

    // Validation
    if (!name || !email || !password || !code) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Check if code exists and is valid
    const storedData = verificationCodes.get(email);
    if (!storedData) {
      return res.status(400).json({ 
        message: 'No verification code found. Please request a new code.' 
      });
    }

    if (Date.now() > storedData.expiresAt) {
      verificationCodes.delete(email);
      return res.status(400).json({ 
        message: 'Verification code expired. Please request a new code.' 
      });
    }

    if (storedData.code !== code) {
      return res.status(400).json({ message: 'Invalid verification code' });
    }

    // Check if user already exists (double-check)
    const userExists = await User.findOne({ email });
    if (userExists) {
      verificationCodes.delete(email);
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({ 
      name, 
      email, 
      password: hashedPassword, 
      role 
    });

    // Remove used verification code
    verificationCodes.delete(email);

    res.status(201).json({ 
      token: generateToken(user._id, user.role), 
      role: user.role 
    });
  } catch (error) {
    console.error('Verification error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Register user (original - without email verification)
// @route   POST /api/users/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role = 'official' } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword, role });

    res.status(201).json({ token: generateToken(user._id, user.role), role: user.role });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user
// @route   POST /api/users/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid email or password' });

    if (user.isLocked) return res.status(403).json({ message: 'Account temporarily locked' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      user.loginAttempts += 1;
      if (user.loginAttempts >= 3) user.isLocked = true;
      await user.save();
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    user.loginAttempts = 0;
    await user.save();

    res.json({ token: generateToken(user._id, user.role), role: user.role });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { 
  registerUser, 
  loginUser, 
  sendVerificationCode, 
  verifyAndRegister 
};