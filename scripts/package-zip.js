const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const packageName = 'cloud-luxury-beauty';
const excludeDirs = ['node_modules', '.git', 'dist', 'build', 'coverage', '.next'];

function shouldExclude(filePath) {
  return excludeDirs.some(dir => filePath.includes(dir));
}

function createZip() {
  const rootDir = path.resolve(__dirname, '..');
  const zipName = `${packageName}-${Date.now()}.zip`;
  
  console.log('Creating package zip...');
  
  try {
    execSync(`zip -r ${zipName} . -x "*.git*" "node_modules/*" "dist/*" "build/*" "coverage/*"`, {
      cwd: rootDir,
      stdio: 'inherit'
    });
    
    console.log(`Package created: ${zipName}`);
  } catch (error) {
    console.error('Error creating zip:', error.message);
    process.exit(1);
  }
}

createZip();
