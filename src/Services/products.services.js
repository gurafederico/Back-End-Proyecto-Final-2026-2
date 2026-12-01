import {
    actualizarProducto,
    buscarPorConsulta,
    crearProducto,
    eliminarProducto,
    obtenerPorId,
    obtenerProductos
} from '../Models/product.models.js';

// devuelve todos los productos o los filtrados por categoria
export const getAllProductsService = async (category) => {
    if (category) {
        return await buscarPorConsulta(category);
    }

    return await obtenerProductos();
};

// busca un producto por su id
export const getProductService = async (id) => {
    return await obtenerPorId(id);
};

// crea un producto nuevo
export const createProductService = async (product) => {
    return await crearProducto(product);
};

// edita un producto existente por su id
export const updateProductService = async (id, product) => {
    return await actualizarProducto(id, product);
};

// elimina un producto por su id
export const deleteProductService = async (id) => {
    return await eliminarProducto(id);
};