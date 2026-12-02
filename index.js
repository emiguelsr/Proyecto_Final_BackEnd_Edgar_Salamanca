import express from "express";
import dotenv from "dotenv";

dotenv.config();

console.log(dotenv.config());

console.log("PORT =", process.env.PORT);
console.log("JWT_SECRET =", process.env.JWT_SECRET);

const app = express();

app.get("/", (req, res) => {
  res.json({
    mensaje: "Servidor funcionando"
  });
});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en puerto 3000");
});