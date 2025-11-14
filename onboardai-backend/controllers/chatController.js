import { generateChatAnswer } from '../services/chatService.js';
import { prisma } from '../db.js';

export async function chatHandler(req, res) {
  const user = req.user;
  const { question } = req.body;

  if (!user || !question) {
    return res.status(400).json({ error: 'Missing user or question' });
  }

  try {
    // Fetch all documents accessible to this user's role
    const docs = await prisma.document.findMany({
    where: { roles: { has: user.role } },
    });

    if (!docs.length) {
      return res.status(404).json({ error: 'No documents accessible for your role' });
    }

    // Extract file paths
    const filePaths = docs.map(d => d.filePath);

    // Call Python script
    const answer = await generateChatAnswer(user.role, question, filePaths);

    res.json({ answer });

  } catch (err) {
    console.error('Chat controller error:', err);
    res.status(500).json({ error: 'Failed to generate chat answer', details: err.message });
  }
}