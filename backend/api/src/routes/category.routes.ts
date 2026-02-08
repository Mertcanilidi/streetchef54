import { Router, Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import { Category } from '../models/Category';

const router = Router();
const dataPath = path.join(__dirname, '../data/categories.json');

router.get('/', async (req: Request, res: Response) => {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        const categories: Category[] = JSON.parse(data);
        res.json(categories);
    } catch (error) {
        console.error('Error reading categories:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

export const categoryRoutes = router;
