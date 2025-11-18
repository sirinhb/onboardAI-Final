import { prisma } from './db.js';
import fs from 'fs';
import path from 'path';

async function syncFiles() {
  try {
    // Get all files in uploads directory
    const uploadsDir = path.join(process.cwd(), 'uploads');
    const actualFiles = fs.readdirSync(uploadsDir);
    
    console.log('Files in uploads directory:', actualFiles);
    
    // Get all documents from database
    const dbDocs = await prisma.document.findMany();
    console.log('Documents in database:', dbDocs.map(d => ({ id: d.id, fileName: d.fileName, filePath: d.filePath })));
    
    // Update database to match actual files
    for (const file of actualFiles) {
      const filePath = `uploads\\${file}`;
      
      // Check if this file exists in database
      const existingDoc = dbDocs.find(d => d.filePath.includes(file));
      
      if (!existingDoc) {
        console.log(`Creating database entry for: ${file}`);
        await prisma.document.create({
          data: {
            fileName: file,
            originalName: file,
            filePath: filePath,
            fileSize: BigInt(fs.statSync(path.join(uploadsDir, file)).size),
            mimeType: 'application/pdf',
            uploadedById: 1, // Assuming user ID 1
            roles: ['PROJECT_LEAD', 'NEW_HIRE', 'MANAGER', 'PRODUCT_OWNER']
          }
        });
      }
    }
    
    console.log('Sync complete!');
  } catch (error) {
    console.error('Sync error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

syncFiles();