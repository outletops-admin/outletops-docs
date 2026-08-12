import fs from 'fs';
import path from 'path';

const sourceDir = path.resolve('.');
const targetDir = path.resolve('../../outletops-docs');

console.log(`Syncing from: ${sourceDir}`);
console.log(`Syncing to: ${targetDir}`);

const filesToSync = [
  'src/App.tsx',
  'src/index.css',
  'src/data/docsData.ts',
  'src/data/categories/gettingStarted.ts',
  'src/data/categories/superadmin.ts',
  'src/data/categories/management.ts',
  'src/data/categories/pos.ts',
];

filesToSync.forEach((relPath) => {
  const srcPath = path.join(sourceDir, relPath);
  const destPath = path.join(targetDir, relPath);

  if (fs.existsSync(srcPath)) {
    const destDir = path.dirname(destPath);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    fs.copyFileSync(srcPath, destPath);
    console.log(`Successfully synced: ${relPath}`);
  } else {
    console.error(`Source file not found: ${relPath}`);
  }
});

console.log('Sync completed.');
