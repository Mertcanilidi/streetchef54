import express from 'express';
import cors from 'cors';
import { categoryRoutes } from './routes/category.routes';
import { productRoutes } from './routes/product.routes';
import { settingsRoutes } from './routes/settings.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/settings', settingsRoutes);

export default app;
