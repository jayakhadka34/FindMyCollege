import express from "express";
import { identifier, isAdmin } from "../middleware/identification.js";
import { createCourse, getCourses } from "../controllers/courseController.js";

const router = express.Router();

// Admin: create course
router.post("/", identifier, isAdmin, createCourse);

// Everyone: view courses
router.get("/", getCourses);

export default router;
