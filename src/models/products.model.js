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

export const getAllProductsModel = () => {
  return products;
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