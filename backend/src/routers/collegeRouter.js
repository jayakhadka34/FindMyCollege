import express from "express";
import { identifier, isAdmin } from "../middleware/identification.js";
import { createCollege, getColleges } from "../controllers/collegeController.js";

const router = express.Router();

// Admin creates a college
router.post("/", identifier, isAdmin, createCollege);

// Anyone can view colleges
router.get("/", getColleges);

export default router;
