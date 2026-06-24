const express = require('express');
const multer = require('multer');
const path = require('path');
const {
  uploadResume,
  analyzeResume,
  getHistory,
} = require('../controllers/resumeController');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});

const pdfFilter = (req, file, cb) => {
  const isPdf = file.mimetype === 'application/pdf';
  cb(null, isPdf ? true : false);
};

const upload = multer({ storage, fileFilter: pdfFilter });

router.get('/history', getHistory);
router.post('/upload', upload.single('resume'), uploadResume);
router.post('/analyze', upload.single('resume'), analyzeResume);

module.exports = router;
