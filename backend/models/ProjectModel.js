// Project model for MongoDB
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  budget: { type: Number },
  spent: { type: Number, default: 0 },
  status: {
    type: String,
    enum: [
      'Low risk',
      'Suspicious / Might be Fraud',
      'High risk / Likely Fraud'
    ],
    default: 'Low risk'
  },
  projectStage: {
    type: String,
    enum: ['Ongoing', 'Completed'],
    default: 'Ongoing'
  },
  startDate: { type: Date, required: true },
  targetCompletion: { type: Date, required: true },
  documentUrl: { type: String },
  fileName: { type: String },
  txHash: { type: String },
  hash: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
