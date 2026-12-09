// Build minimal : copie src/ dans dist/
const fs = require('node:fs');

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('src', 'dist', { recursive: true });
console.log('Build terminé : dist/ créé');
