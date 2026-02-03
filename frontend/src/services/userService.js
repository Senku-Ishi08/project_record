// Axios API calls for login/register
import axios from 'axios';
const API_URL = 'http://localhost:5000/api/users';

const login = (data) => axios.post(`${API_URL}/login`, data);
const register = (data) => axios.post(`${API_URL}/register`, data);

export default { login, register };
