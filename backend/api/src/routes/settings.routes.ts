import { Router } from 'express';
import * as fs from 'fs';
import * as path from 'path';

const router = Router();

const settingsPath = path.join(__dirname, '../data/settings.json');

interface Settings {
    siteName?: string;
    phone?: string;
    email?: string;
    address?: string;
    whatsapp?: string;
    workingHours?: string;
}

function readSettings(): Settings {
    try {
        if (fs.existsSync(settingsPath)) {
            const data = fs.readFileSync(settingsPath, 'utf-8');
            return JSON.parse(data);
        }
    } catch {
        // Return defaults on error
    }
    return {
        siteName: 'Street Chef',
        phone: '',
        email: '',
        address: '',
        whatsapp: '',
        workingHours: ''
    };
}

function writeSettings(settings: Settings): void {
    fs.writeFileSync(settingsPath, JSON.stringify(settings, null, 2));
}

// GET /api/settings
router.get('/', (_req, res) => {
    const settings = readSettings();
    res.json({ success: true, data: settings });
});

// PUT /api/settings
router.put('/', (req, res) => {
    const newSettings: Settings = {
        siteName: req.body.siteName || '',
        phone: req.body.phone || '',
        email: req.body.email || '',
        address: req.body.address || '',
        whatsapp: req.body.whatsapp || '',
        workingHours: req.body.workingHours || ''
    };
    writeSettings(newSettings);
    res.json({ success: true, data: newSettings });
});

// POST /api/settings (alias for PUT)
router.post('/', (req, res) => {
    const newSettings: Settings = {
        siteName: req.body.siteName || '',
        phone: req.body.phone || '',
        email: req.body.email || '',
        address: req.body.address || '',
        whatsapp: req.body.whatsapp || '',
        workingHours: req.body.workingHours || ''
    };
    writeSettings(newSettings);
    res.json({ success: true, data: newSettings });
});

export const settingsRoutes = router;
