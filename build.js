const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const OUTPUT_DIR = path.join(ROOT_DIR, 'public');
const STATIC_FILES = ['index.html', 'styles.css', 'script.js'];

fs.rmSync(OUTPUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUTPUT_DIR, { recursive: true });

for (const file of STATIC_FILES) {
  const src = path.join(ROOT_DIR, file);
  const dest = path.join(OUTPUT_DIR, file);
  fs.copyFileSync(src, dest);
}

console.log(`Built ${STATIC_FILES.length} static files into public/`);
