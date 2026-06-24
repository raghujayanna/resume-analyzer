const mongoose = require('mongoose');

const ResumeAnalysisSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  score: { type: Number, required: true },
  strengths: { type: [String], default: [] },
  weaknesses: { type: [String], default: [] },
  improvements: { type: [String], default: [] },
  recommendedRoles: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('ResumeAnalysis', ResumeAnalysisSchema);
