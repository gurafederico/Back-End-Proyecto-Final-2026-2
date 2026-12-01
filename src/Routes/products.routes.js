import express from 'express';
import {
    getAllProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct
} from '../Controllers/products.controllers.js';
import { authentication } from '../Middlewares/authentication.js';

const router = express.Router();

// listar todos los productos o filtrar por categoria (?category=)
router.get('/', getAllProducts);

// obtener un producto por id
router.get('/:id', getProduct);

// crear un producto (requiere token jwt)
router.post('/create', authentication, createProduct);

// editar un producto por id (requiere token jwt)
router.put('/:id', authentication, updateProduct);

// eliminar un producto por id (requiere token jwt)
router.delete('/:id', authentication, deleteProduct);

export default router;