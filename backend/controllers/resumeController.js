const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const { analyzeResumeText } = require('../services/geminiService');

exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'PDF file is required.' });
    }

    const dataBuffer = fs.readFileSync(req.file.path);
    const parsed = await pdfParse(dataBuffer);

    return res.json({
      success: true,
      filename: req.file.filename,
      extractedText: parsed.text,
    });
  } catch (error) {
    console.error('Upload resume error:', error);
    return res.status(500).json({ success: false, message: 'Failed to upload and extract resume.' });
  }
};

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'PDF file is required.' });
    }

    const dataBuffer = fs.readFileSync(req.file.path);
    const parsed = await pdfParse(dataBuffer);
    const extractedText = parsed.text || '';

    const analysis = await analyzeResumeText(extractedText.trim());

    const savedAnalysis = await ResumeAnalysis.create({
      filename: req.file.filename,
      score: analysis.score,
      strengths: analysis.strengths,
      weaknesses: analysis.weaknesses,
      improvements: analysis.improvements,
      recommendedRoles: analysis.recommendedRoles,
    });

    return res.json({
      success: true,
      analysis: savedAnalysis,
    });
  } catch (error) {
    console.error('Analyze resume error:', error);
    return res.status(500).json({ success: false, message: 'Failed to analyze resume.' });
  }
};

exports.getHistory = async (req, res) => {
  try {
    const history = await ResumeAnalysis.find().sort({ createdAt: -1 }).limit(20);
    return res.json({ success: true, history });
  } catch (error) {
    console.error('Get history error:', error);
    return res.status(500).json({ success: false, message: 'Failed to load analysis history.' });
  }
};
