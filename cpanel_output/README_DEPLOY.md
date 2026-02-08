# cPanel Deployment Guide

## Frontend Deployment (public_html)
The contents of this `cpanel_output` folder are ready to be uploaded to your `public_html` directory.

- **Root files**: QR Menu application
- **/admin folder**: Admin Panel application
- **.htaccess**: configured for SPA routing and API proxying (if applicable)

## Backend Deployment
The backend info is in `backend/api`.

1. Upload `backend/api` folder to the root (outside public_html if possible).
2. Install dependencies: `npm install --production`
3. Use cPanel "Setup Node.js App" to run `dist/server.js`.
   - Application root: `backend/api`
   - Application URL: `api` (or configure .htaccess to proxy /api to the port)
   - Startup file: `dist/server.js`
4. Ensure `.env` file is present with database credentials.
