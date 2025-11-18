import { generateSummary } from '../services/summaryService.js';
import { prisma } from '../db.js';
import fs from 'fs';
import path from 'path';

export async function generateSummaryHandler(req, res) {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    const { documentId } = req.body;

    let docs;
    if (documentId) {
      // Generate summary for specific document
      const doc = await prisma.document.findFirst({
        where: {
          id: Number(documentId),
          roles: {
            has: user.role
          }
        }
      });

      if (!doc) {
        return res.status(404).json({
          error: 'Document not found or not accessible for your role'
        });
      }
      docs = [doc];
    } else {
      // Generate summary for all accessible documents
      docs = await prisma.document.findMany({
        where: { roles: { has: user.role } }
      });

      console.log(`Found ${docs.length} documents for role ${user.role}:`, docs.map(d => ({ id: d.id, fileName: d.fileName, filePath: d.filePath, roles: d.roles })));

      if (!docs.length) {
        return res.status(404).json({ error: 'No documents accessible for your role' });
      }
    }

    // Extract file paths and filter existing files
    const filePaths = docs.map(d => d.filePath)
      .map(filePath => path.isAbsolute(filePath) ? filePath : path.join(process.cwd(), filePath))
      .filter(filePath => {
        const exists = fs.existsSync(filePath);
        if (!exists) console.log(`File not found: ${filePath}`);
        return exists;
      });

    if (!filePaths.length) {
      return res.status(404).json({ error: 'No accessible document files found on disk' });
    }

    // Call Python script
    const summary = await generateSummary(user.role, filePaths);

    return res.status(200).json({ summary });
  } catch (err) {
    console.error('Summary generation error:', err);
    return res.status(500).json({
      error: 'Failed to generate summary',
      details: err.message
    });
  }
}