import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rutasProductos from './src/Routes/products.routes.js';
import authRouter from './src/Routes/auth.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// middlewares globales
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ruta de prueba inicial
app.get('/', (req, res) => {
    res.json({ message: 'API REST funcionando correctamente' });
});

// montar routers antes del 404
app.use('/api/products', rutasProductos);
app.use('/api/auth', authRouter);

// ruta no encontrada
app.use((req, res) => {
    res.status(404).json({
        error: true,
        message: 'Ruta no encontrada'
    });
});

// manejo general de errores
app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    res.status(status).json({
        error: true,
        message: err.message || 'Error interno del servidor'
    });
});

// levantar servidor en local 
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
}

export default app;