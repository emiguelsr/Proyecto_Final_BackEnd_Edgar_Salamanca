import { generateToken } from "../utils/jwt.js";

export const login = (req, res) => {
  const { email, password } = req.body;

  if (
    email !== "admin@gmail.com" ||
    password !== "1234"
  ) {
    return res.status(401).json({
      error: "Credenciales inválidas"
    });
  }

  const token = generateToken({
    email
  });

  res.json({
    token
  });
};