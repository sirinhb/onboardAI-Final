import { spawn } from 'child_process';
import path from 'path';

export async function generateChatAnswer(role, question, filePaths) {
  // Convert relative paths to absolute paths
  const absolutePaths = filePaths.map(filePath => {
    if (path.isAbsolute(filePath)) return filePath;
    return path.join(process.cwd(), filePath);
  });

  return new Promise((resolve, reject) => {
    const scriptPath = path.join(process.cwd(), 'rag_pipeline', 'rag_rbac_chatbot.py');
    const args = [scriptPath, role, question, ...absolutePaths];

    console.log('Running Python script with args:', args);

    const pyProcess = spawn('py', args); // Use 'py' launcher on Windows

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