import {
  getAllProductsModel,
  getProductByIdModel,
  createProductModel,
  deleteProductModel
} from "../models/products.model.js";

export const getAllProductsService = async () => {
  return await getAllProductsModel();
};

export const getProductByIdService = async (id) => {
  return await getProductByIdModel(id);
};

export const createProductService = async (productData) => {
  return await createProductModel(productData);
};

export const deleteProductService = async (id) => {
  return await deleteProductModel(id);
};
