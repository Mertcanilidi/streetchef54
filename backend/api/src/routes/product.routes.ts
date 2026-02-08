import { Router, Request, Response } from 'express';
import fs from 'fs/promises';
import path from 'path';
import { Product } from '../models/Product';

const router = Router();
const dataPath = path.join(__dirname, '../data/products.json');

router.get('/', async (req: Request, res: Response) => {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        const products: Product[] = JSON.parse(data);
        res.json(products);
    } catch (error) {
        console.error('Error reading products:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

router.post('/', async (req: Request, res: Response) => {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        const products: Product[] = JSON.parse(data);

        const newProduct: Product = req.body;
        // Generate simple 6-digit ID
        newProduct.id = Math.floor(100000 + Math.random() * 900000).toString();

        products.push(newProduct);
        await fs.writeFile(dataPath, JSON.stringify(products, null, 2));

        res.status(201).json(newProduct);
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

router.put('/:id', async (req: Request, res: Response) => {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        let products: Product[] = JSON.parse(data);
        const { id } = req.params;

        const index = products.findIndex(p => p.id === id);
        if (index === -1) {
            return res.status(404).json({ message: 'Product not found' });
        }

        products[index] = { ...req.body, id }; // Ensure ID matches URL
        await fs.writeFile(dataPath, JSON.stringify(products, null, 2));

        res.json(products[index]);
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

router.patch('/:id/status', async (req: Request, res: Response) => {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        let products: Product[] = JSON.parse(data);
        const { id } = req.params;

        const product = products.find(p => p.id === id);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        product.isActive = !product.isActive;
        await fs.writeFile(dataPath, JSON.stringify(products, null, 2));

        res.json(product);
    } catch (error) {
        console.error('Error toggling status:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const data = await fs.readFile(dataPath, 'utf-8');
        let products: Product[] = JSON.parse(data);
        const { id } = req.params;

        const newProducts = products.filter(p => p.id !== id);
        await fs.writeFile(dataPath, JSON.stringify(newProducts, null, 2));

        res.status(204).send();
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({ message: 'Internal Server Error' });
    }
});

export const productRoutes = router;
