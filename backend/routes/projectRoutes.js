// Routes for project CRUD operations
const express = require('express');
const { addProject, getProjects, getProjectById } = require('../controllers/projectController');
const { projectValidators, handleValidation } = require('../middleware/validation');

module.exports = (upload) => {
  const router = express.Router();

  router.post('/', upload.single('file'), projectValidators, handleValidation, addProject);
  router.get('/', getProjects);
  router.get('/:id', getProjectById);

  return router;
};
