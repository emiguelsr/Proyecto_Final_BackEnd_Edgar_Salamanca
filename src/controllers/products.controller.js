import {
  getAllProductsService,
  getProductByIdService,
  createProductService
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
  const newProduct = createProductService(req.body);

  res.status(201).json(newProduct);
};