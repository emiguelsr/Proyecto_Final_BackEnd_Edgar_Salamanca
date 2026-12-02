import {
  getAllProductsService,
  getProductByIdService,
  createProductService,
  deleteProductService
} from "../services/products.service.js";

export const getAllProducts = (req, res) => {
  const products = getAllProductsService();

  res.json(products);
};

export const getProductById = (req, res) => {
  const product = getProductByIdService(req.params.id);

  res.json(product);
};

export const createProduct = (req, res) => {
  const { name, category, price, stock } = req.body;

  if (!name || !category || !price || stock === undefined) {
    return res.status(400).json({
      error: "Todos los campos son obligatorios"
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