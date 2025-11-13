import express from "express";
import { identifier } from "../middleware/identification.js";
import {
  addToCart,
  getCart,
  removeFromCart,
  clearCart,
} from "../controllers/cartController.js";

const router = express.Router();

// user must be logged in
router.post("/add", identifier, addToCart);
router.get("/", identifier, getCart);
router.delete("/item/:courseId", identifier, removeFromCart);
router.delete("/clear", identifier, clearCart);

export default router;
