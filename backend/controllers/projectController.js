// Fully implemented project controller with AI + blockchain integration
const Project = require('../models/ProjectModel');
const { analyzeBudget } = require('../utils/aiAnalysis');
const { addProjectOnChain } = require('../utils/blockchain');

const addProject = async (req, res) => {
  try {
    const { title, description, budget, documentUrl, startDate, targetCompletion, projectStage } = req.body;
    const file = req.file; // Handle file upload
    
    // Use uploaded file or provided documentUrl
    const finalDocUrl = file ? `/uploads/${file.filename}` : documentUrl;
    
    const projectData = {
      budget: parseInt(budget),
      spent: 0 // Initialize spent amount
    };
    
    const status = await analyzeBudget(projectData);

    const project = await Project.create({ 
      title, 
      description, 
      budget: parseInt(budget), 
      startDate: new Date(startDate),
      targetCompletion: new Date(targetCompletion),
      documentUrl: finalDocUrl, 
      status,
      projectStage: projectStage || 'Ongoing',
      fileName: file ? file.filename : null,
      hash: Date.now().toString(16) // Generate hash for blockchain
    });

    try {
      const txHash = await addProjectOnChain(project);
      res.status(201).json({ 
        project, 
        txHash, 
        message: 'Project uploaded successfully and recorded on blockchain' 
      });
    } catch (blockchainError) {
      console.warn('⚠️  Blockchain recording failed, but project saved:', blockchainError.message);
      res.status(201).json({ 
        project, 
        txHash: null,
        warning: 'Project saved but blockchain recording failed. ' + blockchainError.message,
        message: 'Project uploaded successfully' 
      });
    }
  } catch (error) {
    console.error('Error adding project:', error);
    res.status(500).json({ message: error.message || 'Failed to upload project' });
  }
};

const getProjects = async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
};

const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  res.json(project);
};

module.exports = { addProject, getProjects, getProjectById };
