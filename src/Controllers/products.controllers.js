import {
    getAllProductsService,
    getProductService,
    createProductService,
    updateProductService,
    deleteProductService
} from '../Services/products.services.js';

// obtiene todos los productos o filtra por query ?category=
export async function getAllProducts(req, res) {
    const category = req.query.category;

    try {
        const products = await getAllProductsService(category);

        if (products.length > 0) {
            return res.status(200).json({
                message: 'Productos encontrados',
                data: products
            });
        }

        return res.status(404).json({
            message: 'Producto/s no encontrado/s'
        });
    } catch (error) {
        console.error('Error en getAllProducts:', error);
        return res.status(500).json({
            message: 'Error interno'
        });
    }
}

// obtiene un producto por id
export async function getProduct(req, res) {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            message: 'El id del producto es necesario'
        });
    }

    try {
        const product = await getProductService(id);

        if (product) {
            return res.status(200).json({
                message: 'Producto encontrado',
                data: product
            });
        }

        return res.status(404).json({
            message: 'Producto no encontrado'
        });
    } catch (error) {
        console.error('Error en getProduct:', error);
        return res.status(500).json({
            message: 'Error interno'
        });
    }
}

// crea un nuevo producto
export async function createProduct(req, res) {
    const product = req.body;

    if (!product || Object.keys(product).length === 0) {
        return res.status(400).json({
            message: 'El producto es necesario'
        });
    }

    try {
        const newProduct = await createProductService(product);
        return res.status(201).json({
            message: 'Creacion de producto exitosa',
            data: newProduct
        });
    } catch (error) {
        console.error('Error en createProduct:', error);
        return res.status(500).json({
            message: 'Error interno'
        });
    }
}

// edita un producto existente por id
export async function updateProduct(req, res) {
    const { id } = req.params;
    const productData = req.body;

    if (!id) {
        return res.status(400).json({
            message: 'El id del producto es necesario'
        });
    }

    if (!productData || Object.keys(productData).length === 0) {
        return res.status(400).json({
            message: 'Los datos del producto son necesarios'
        });
    }

    try {
        const updatedProduct = await updateProductService(id, productData);

        if (updatedProduct) {
            return res.status(200).json({
                message: 'Producto actualizado',
                data: updatedProduct
            });
        }

        return res.status(404).json({
            message: 'Producto no encontrado'
        });
    } catch (error) {
        console.error('Error en updateProduct:', error);
        return res.status(500).json({
            message: 'Error interno'
        });
    }
}

// elimina un producto por id
export async function deleteProduct(req, res) {
    const { id } = req.params;

    if (!id) {
        return res.status(400).json({
            message: 'El id del producto es necesario'
        });
    }

    try {
        const deletedId = await deleteProductService(id);

        if (deletedId) {
            return res.status(200).json({
                message: 'Producto eliminado',
                data: deletedId
            });
        }

        return res.status(404).json({
            message: 'Producto no encontrado'
        });
    } catch (error) {
        console.error('Error en deleteProduct:', error);
        return res.status(500).json({
            message: 'Error interno'
        });
    }
}