import express from 'express';
import { authenticate } from '../middleware/authenticate.js';
import { prisma } from '../db.js';
import fs from 'fs';

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    console.log('Fetching documents for user:', req.user.id);
    
    const documents = await prisma.document.findMany({
      where: {
        uploadedById: req.user.id
      },
      select: {
        id: true,
        fileName: true,
        originalName: true,
        roles: true,
        createdAt: true,
        fileSize: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    // Convert BigInt to string for JSON serialization
    const documentsWithStringSize = documents.map(doc => ({
      ...doc,
      fileSize: doc.fileSize.toString()
    }));

    console.log('Found documents:', documentsWithStringSize.length);
    res.json({ documents: documentsWithStringSize });
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({ error: 'Failed to fetch documents', details: error.message });
  }
});

router.delete('/:id', authenticate, async (req, res) => {
  try {
    const documentId = parseInt(req.params.id);
    
    // Find document and verify ownership
    const document = await prisma.document.findFirst({
      where: {
        id: documentId,
        uploadedById: req.user.id
      }
    });

    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Delete file from filesystem
    if (fs.existsSync(document.filePath)) {
      fs.unlinkSync(document.filePath);
    }

    // Delete from database
    await prisma.document.delete({
      where: { id: documentId }
    });

    res.json({ message: 'Document deleted successfully' });
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).json({ error: 'Failed to delete document' });
  }
});

export default router;