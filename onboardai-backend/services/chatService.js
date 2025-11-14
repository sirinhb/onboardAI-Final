import { spawn } from 'child_process';
import path from 'path';

export async function generateChatAnswer(role, question, filePaths) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(process.cwd(), 'rag_pipeline', 'rag_rbac_chatbot.py');
    const args = [scriptPath, role, question, ...filePaths];

    console.log('Running Python script with args:', args);

    const pyProcess = spawn('python', args);

    let output = '';
    let errorOutput = '';

    pyProcess.stdout.on('data', data => output += data.toString());
    pyProcess.stderr.on('data', data => errorOutput += data.toString());

    pyProcess.on('close', code => {
      if (code !== 0) {
        console.error('Python stderr:', errorOutput);
        reject(new Error(`Python exited with code ${code}: ${errorOutput}`));
      } else {
        resolve(output.trim());
      }
    });
  });
}