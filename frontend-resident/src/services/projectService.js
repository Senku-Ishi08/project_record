// Axios API calls for projects
import axios from 'axios';
const API_URL = 'http://localhost:5000/api/projects';

const getProjects = () => axios.get(API_URL);
const getProjectById = (id) => axios.get(`${API_URL}/${id}`);
const addProject = (data) => axios.post(API_URL, data);

export default { getProjects, getProjectById, addProject };
