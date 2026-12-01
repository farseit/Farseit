// cPanel Application startup file: start.js
// Boot-e DB migration chalay, tarpor API start kore.
const { execSync } = require('child_process');
const path = require('path');

const prisma = path.join(__dirname, 'node_modules', '.bin', 'prisma');
for (const cmd of ['generate', 'migrate deploy']) {
  try {
    execSync(`"${prisma}" ${cmd}`, { stdio: 'inherit', cwd: __dirname });
  } catch (e) {
    console.error(`prisma ${cmd} failed:`, e.message);
  }
}
require('./dist/main');