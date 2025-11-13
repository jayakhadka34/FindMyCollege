import express from "express";
import { identifier, isAdmin } from "../middleware/identification.js";
import postModel from "../models/postModels.js";

const router = express.Router();

// Example controller inline for now
router.post("/create", identifier, isAdmin, async (req, res) => {
  try {
    const { title, description } = req.body;

    const post = await postModel.create({
      title,
      description,
      userId: req.user.userId, // admin who created it
    });

    res.status(201).json({ success: true, post });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Could not create post" });
  }
});

// Everyone can see posts (no admin check)
router.get("/", async (req, res) => {
  try {
    const posts = await postModel
      .find()
      .populate("userId", "email role"); // optional
    res.status(200).json({ success: true, posts });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Could not fetch posts" });
  }
});

export default router;
