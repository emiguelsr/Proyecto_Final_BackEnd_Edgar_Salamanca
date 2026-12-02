import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService
} from "../services/products.service.js";

export const getAllProducts = async (req, res) => {
  const products = await getAllProductsService();

  res.json(products);
};

export const getProductById = (req, res) => {
  const product = getProductByIdService(req.params.id);

  res.json(product);
};

export const createProduct = (req, res) => {
  const { name, category, price, stock } = req.body;

  if (!name || !category) {
    return res.status(400).json({
      error: "Nombre y categoría son obligatorios"
    });
  }

  if (price <= 0) {
    return res.status(400).json({
      error: "El precio debe ser mayor a 0"
    });
  }

  if (stock < 0) {
    return res.status(400).json({
      error: "El stock no puede ser negativo"
    });
  }

  const newProduct = createProductService(req.body);

  res.status(201).json(newProduct);
};

export const deleteProduct = (req, res) => {
  const deletedProduct = deleteProductService(req.params.id);

  if (!deletedProduct) {
    return res.status(404).json({
      error: "Producto no encontrado"
    });
  }

  res.json(deletedProduct);
};