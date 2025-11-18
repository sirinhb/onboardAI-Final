import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { authenticate } from '../middleware/authenticate.js';
import { prisma } from '../db.js';

const router = express.Router();

// --- Multer storage config ---
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join('uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (mimetype && extname) cb(null, true);
  else cb(new Error('Invalid file type. Allowed: JPEG, PNG, GIF, PDF, DOC, DOCX, TXT'));
};

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter,
});

// --- Upload endpoint ---
router.post('/', authenticate, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    let { roles, role, contentText } = req.body;

    // --- Normalize roles input ---
    if (roles) {
      if (typeof roles === 'string') {
        roles = roles.split(',').map(r => r.trim().toUpperCase()); // comma-separated string
      } else if (Array.isArray(roles)) {
        roles = roles.map(r => r.toUpperCase());
      }
    } else if (role) {
      roles = [role.trim().toUpperCase()];
    } else {
      return res.status(400).json({ error: 'At least one role is required' });
    }

    // Validate roles
    const validRoles = ['PROJECT_LEAD', 'NEW_HIRE', 'MANAGER', 'PRODUCT_OWNER'];
    roles = roles.filter(r => validRoles.includes(r));
    if (roles.length === 0) return res.status(400).json({ error: 'No valid roles provided' });

    // Debug logging
    console.log('File uploaded to:', req.file.path);
    console.log('File exists after upload:', fs.existsSync(req.file.path));
    console.log('File size:', req.file.size);

    // --- Save document metadata ---
    const document = await prisma.document.create({
      data: {
        fileName: req.file.filename,
        originalName: req.file.originalname,
        filePath: req.file.path,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        uploadedById: req.user.id,
        roles, // enum array
        contentText: contentText || '',
      },
    });

    console.log('Document saved to database:', document.id, document.filePath);

    res.status(200).json({
      message: 'File uploaded successfully',
      file: { ...document, fileSize: document.fileSize.toString() },
    });
  } catch (error) {
    console.error('UPLOAD ERROR:', error);
    res.status(500).json({ error: 'Internal Server Error', details: error.message });
  }
});

export default router;