import { spawn } from 'child_process';
import path from 'path';

export async function generateSummary(role, filePaths) {
  // Ensure filePaths is an array
  if (!Array.isArray(filePaths)) filePaths = [filePaths];

  return new Promise((resolve, reject) => {
    const pythonPath = 'python'; // or 'python3'
    const scriptPath = path.join(process.cwd(), 'rag_pipeline', 'rag_rbac_services_chroma.py');

    // Pass the file paths as a JSON string
    const pyProcess = spawn(pythonPath, [scriptPath, role, JSON.stringify(filePaths)]);

    let output = '';
    let errorOutput = '';

    pyProcess.stdout.on('data', (data) => (output += data.toString()));
    pyProcess.stderr.on('data', (data) => (errorOutput += data.toString()));

    pyProcess.on('close', (code) => {
      if (code !== 0) {
        console.error('PYTHON ERROR OUTPUT:\n', errorOutput);
        reject(new Error(`Python script exited with code ${code}\n${errorOutput}`));
      } else {
        resolve(output.trim());
      }
    });
  });
}