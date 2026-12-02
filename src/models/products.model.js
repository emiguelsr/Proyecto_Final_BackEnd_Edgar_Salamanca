import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase.js";

const products = [
  {
    id: 1,
    name: "Queso Roquefort Bavaria",
    category: "Quesos",
    price: 100000,
    stock: 10
  },
  {
    id: 2,
    name: "Queso Provolone Santa Rosa",
    category: "Quesos",
    price: 150000,
    stock: 15
  }
];

export const getAllProductsModel = async () => {
  const querySnapshot = await getDocs(
    collection(db, "products")
  );

  const firestoreProducts = [];

  querySnapshot.forEach((doc) => {
    firestoreProducts.push({
      id: doc.id,
      ...doc.data()
    });
  });

  return firestoreProducts;
};

export const getProductByIdModel = (id) => {
  return products.find(
    product => product.id === Number(id)
  );
};

export const createProductModel = (productData) => {
  const newProduct = {
    id: products.length + 1,
    ...productData
  };

  products.push(newProduct);

  return newProduct;
};

export const deleteProductModel = (id) => {
  const productIndex = products.findIndex(
    product => product.id === Number(id)
  );

  if (productIndex === -1) {
    return null;
  }

  const deletedProduct = products[productIndex];

  products.splice(productIndex, 1);

  return deletedProduct;
};