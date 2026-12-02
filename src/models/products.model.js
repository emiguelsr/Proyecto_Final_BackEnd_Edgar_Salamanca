import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  deleteDoc
} from "firebase/firestore";
import { db } from "../config/firebase.js";

export const getAllProductsModel = async () => {
  const querySnapshot = await getDocs(
    collection(db, "products")
  );

  const firestoreProducts = [];

  querySnapshot.forEach((docItem) => {
    firestoreProducts.push({
      id: docItem.id,
      ...docItem.data()
    });
  });

  return firestoreProducts;
};

export const getProductByIdModel = async (id) => {
  const productRef = doc(db, "products", id);

  const productSnapshot = await getDoc(productRef);

  if (!productSnapshot.exists()) {
    return null;
  }

  return {
    id: productSnapshot.id,
    ...productSnapshot.data()
  };
};

export const createProductModel = async (productData) => {
  const docRef = await addDoc(
    collection(db, "products"),
    productData
  );

  return {
    id: docRef.id,
    ...productData
  };
};

export const deleteProductModel = async (id) => {
  console.log("ID RECIBIDO:", id);

  const productRef = doc(db, "products", id);

  const productSnapshot = await getDoc(productRef);

  console.log("EXISTE:", productSnapshot.exists());

  if (!productSnapshot.exists()) {
    return null;
  }

  const deletedProduct = {
    id: productSnapshot.id,
    ...productSnapshot.data()
  };

  console.log(
    "PRODUCTO A ELIMINAR:",
    deletedProduct
  );

  await deleteDoc(productRef);

  console.log("ELIMINADO");

  return deletedProduct;
};