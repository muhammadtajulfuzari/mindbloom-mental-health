const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const webOutput = path.join(projectRoot, 'android-web');
const appFiles = [
  'index.html',
  'styles.css',
  'assistant-local.js',
  'script.js',
  'manifest.webmanifest',
  'service-worker.js'
];

fs.mkdirSync(webOutput, { recursive: true });

for (const file of appFiles) {
  fs.copyFileSync(path.join(projectRoot, file), path.join(webOutput, file));
}

const iconSource = path.join(projectRoot, 'icons');
const iconOutput = path.join(webOutput, 'icons');
fs.mkdirSync(iconOutput, { recursive: true });

for (const file of fs.readdirSync(iconSource)) {
  if (file.endsWith('.svg') || file.endsWith('.png')) {
    fs.copyFileSync(path.join(iconSource, file), path.join(iconOutput, file));
  }
}
