import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel
} from "../models/products.model.js";

export const getAllProductsService = () => {
  return getAllProductsModel();
};

export const getProductByIdService = (id) => {
  return getProductByIdModel(id);
};

export const createProductService = (productData) => {
  return createProductModel(productData);
};