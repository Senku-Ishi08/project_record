// Project model for MongoDB
const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  budget: { type: Number },
  spent: { type: Number, default: 0 },
  status: { type: String, enum: ['Green', 'Yellow', 'Red'], default: 'Green' },
  documentUrl: { type: String },
  fileName: { type: String },
  txHash: { type: String },
  hash: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
