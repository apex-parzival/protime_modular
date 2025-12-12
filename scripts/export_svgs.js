
const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src', 'assets');
const outDir = path.join(__dirname, '..', 'public', 'assets');

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const files = fs.readdirSync(srcDir).filter(f => f.endsWith('.svg'));
files.forEach(f => {
  const src = path.join(srcDir, f);
  const dest = path.join(outDir, f);
  fs.copyFileSync(src, dest);
  console.log('Exported', f);
});
console.log('All SVGs exported to public/assets');
