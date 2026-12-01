import express from "express";
import productsRouter from "./src/routes/products.routes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Productos"
  });
});

app.use("/api/products", productsRouter);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en puerto ${PORT}`);
});