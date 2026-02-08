const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const outputDir = path.join(rootDir, 'cpanel_output');

// Helper to run commands
const run = (cmd, cwd) => {
    console.log(`> Running: ${cmd} in ${cwd}`);
    execSync(cmd, { cwd, stdio: 'inherit' });
};

// Helper to copy directory
const copyDir = (src, dest) => {
    fs.mkdirSync(dest, { recursive: true });
    const entries = fs.readdirSync(src, { withFileTypes: true });

    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);

        if (entry.isDirectory()) {
            copyDir(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
};

const main = () => {
    console.log('🚀 Starting cPanel Build Process...');

    // 1. Clean output directory
    if (fs.existsSync(outputDir)) {
        console.log('🧹 Cleaning previous build...');
        fs.rmSync(outputDir, { recursive: true, force: true });
    }
    fs.mkdirSync(outputDir, { recursive: true });

    // 2. Build QR Menu (Root)
    console.log('\n📱 Building QR Menu...');
    const qrMenuPath = path.join(rootDir, 'apps/qr-menu/react-menu');
    run('npm install', qrMenuPath);
    run('npm run build', qrMenuPath);

    // Copy QR Menu to root of output
    console.log('📂 Copying QR Menu to output root...');
    copyDir(path.join(qrMenuPath, 'dist'), outputDir);

    // 3. Build Admin Panel (/admin)
    console.log('\n🖥️ Building Admin Panel...');
    const adminPath = path.join(rootDir, 'apps/admin');
    run('npm install', adminPath);
    run('npm run build', adminPath);

    // Copy Admin Panel to /admin of output
    console.log('📂 Copying Admin Panel to output/admin...');
    copyDir(path.join(adminPath, 'dist'), path.join(outputDir, 'admin'));

    // 4. Create .htaccess for SPA routing
    console.log('\n📝 Creating .htaccess...');
    const htaccessContent = `<IfModule mod_rewrite.c>
  RewriteEngine On
  
  # Admin Panel SPA Routing
  RewriteRule ^admin/(.*) /admin/index.html [L]

  # API Proxy (Optional if running node app via cPanel Node selector locally)
  RewriteRule ^api/(.*) http://localhost:3000/api/$1 [P,L]

  # QR Menu SPA Routing (Fallback)
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_URI} !^/admin
  RewriteCond %{REQUEST_URI} !^/api
  RewriteRule ^ index.html [L]
</IfModule>
`;
    fs.writeFileSync(path.join(outputDir, '.htaccess'), htaccessContent);

    // 5. Backend Instructions
    console.log('\n⚙️  Preparing Backend Instructions...');
    const readmeContent = `# cPanel Deployment Guide

## Frontend Deployment (public_html)
The contents of this \`cpanel_output\` folder are ready to be uploaded to your \`public_html\` directory.

- **Root files**: QR Menu application
- **/admin folder**: Admin Panel application
- **.htaccess**: configured for SPA routing and API proxying (if applicable)

## Backend Deployment
The backend info is in \`backend/api\`.

1. Upload \`backend/api\` folder to the root (outside public_html if possible).
2. Install dependencies: \`npm install --production\`
3. Use cPanel "Setup Node.js App" to run \`dist/server.js\`.
   - Application root: \`backend/api\`
   - Application URL: \`api\` (or configure .htaccess to proxy /api to the port)
   - Startup file: \`dist/server.js\`
4. Ensure \`.env\` file is present with database credentials.
`;
    fs.writeFileSync(path.join(outputDir, 'README_DEPLOY.md'), readmeContent);

    console.log('\n✅ Build Complete! artifacts are in "cpanel_output" folder.');
};

main();
