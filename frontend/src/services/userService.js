// Axios API calls for login/register
import axios from 'axios';
const API_URL = 'http://localhost:5000/api/users';

const login = (data) => axios.post(`${API_URL}/login`, data);
const register = (data) => axios.post(`${API_URL}/register`, data);

// Email verification methods
const sendVerificationCode = (email) => axios.post(`${API_URL}/signup/send-code`, { email });
const verifyAndRegister = (data) => axios.post(`${API_URL}/signup/verify`, data);

export default { 
  login, 
  register, 
  sendVerificationCode, 
  verifyAndRegister 
};