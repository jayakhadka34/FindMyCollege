import express from "express";
import { studentChat } from "../controllers/chatController.js";
import { identifier } from "../middleware/identification.js";

const router = express.Router();

// If you want only logged-in students to use it:
router.post("/", identifier, studentChat);

// If you want even guests to use it, do:
// router.post("/", studentChat);

export default router;
