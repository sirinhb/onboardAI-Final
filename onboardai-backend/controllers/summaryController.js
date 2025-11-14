import { generateSummary } from '../services/summaryService.js';
import { prisma } from '../db.js';

export async function generateSummaryHandler(req, res) {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    const { documentId } = req.body;
    if (!documentId) return res.status(400).json({ error: 'Missing documentId' });

    // Fetch document metadata that matches the user's role
    const doc = await prisma.document.findFirst({
      where: {
        id: Number(documentId),
        roles: {
          has: user.role  // role array now works with Prisma enum[]
        }
      }
    });

    if (!doc) {
      return res.status(404).json({
        error: 'Document not found or not accessible for your role'
      });
    }

    // Pass the file path and role to Python
    const summary = await generateSummary(user.role, doc.filePath);

    return res.status(200).json({ summary });
  } catch (err) {
    console.error('Summary generation error:', err);
    return res.status(500).json({
      error: 'Failed to generate summary',
      details: err.message
    });
  }
}