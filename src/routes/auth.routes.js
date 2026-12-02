import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    mensaje: "AUTH OK"
  });
});

router.post("/login", (req, res) => {
  res.json({
    mensaje: "LOGIN OK"
  });
});

export default router;