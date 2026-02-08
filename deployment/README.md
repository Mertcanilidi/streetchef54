# Deployment Guide

## Prerequisites
- Node.js v18+
- Nginx
- PM2 (for backend process management)

## Directory Structure
/var/www/streetchef54/
├── admin/       # Build output of apps/admin
├── qr-menu/     # Build output of apps/qr-menu
└── backend/     # Backend API directory

## Deployment Steps

1. **Backend**
   ```bash
   cd backend/api
   npm install --production
   pm2 start src/index.ts --name "streetchef-api" --interpreter ./node_modules/.bin/ts-node
   ```

2. **Frontend (Admin)**
   ```bash
   cd apps/admin
   npm ci
   npm run build
   # Copy dist contents to /var/www/streetchef54/admin
   ```

3. **Frontend (QR Menu)**
   ```bash
   cd apps/qr-menu/react-menu
   npm ci
   npm run build
   # Copy dist contents to /var/www/streetchef54/qr-menu
   ```

4. **Nginx**
   - Copy `deployment/nginx.conf` to `/etc/nginx/sites-available/streetchef54`
   - Symlink to `sites-enabled`
   - Test config: `nginx -t`
   - Restart Nginx: `systemctl restart nginx`

## Environment Variables
Ensure `.env.production` files are used during build.
Backend should have its own `.env` file for database connection.
