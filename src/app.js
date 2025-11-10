/** biome-ignore-all assist/source/organizeImports: <explanation> */
import express from 'express';
import routes from './routes.js';
import fileRoutesConfig from './config/fileRoutes.cjs';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/products-file',fileRoutesConfig);
app.use('/category-file',fileRoutesConfig);

app.use(routes);

export default app;
