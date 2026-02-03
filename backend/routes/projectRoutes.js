// Routes for project CRUD operations
const express = require('express');
const { addProject, getProjects, getProjectById } = require('../controllers/projectController');

module.exports = (upload) => {
  const router = express.Router();

  router.post('/', upload.single('file'), addProject);
  router.get('/', getProjects);
  router.get('/:id', getProjectById);

  return router;
};
