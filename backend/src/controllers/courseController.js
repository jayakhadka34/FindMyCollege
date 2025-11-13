import courseModel from "../models/courseModel.js";

export const createCourse = async (req, res) => {
  try {
    const {
      title,
      subtitle,
      skillCategory,
      level,
      price,
      imageUrl,
      provider,
      description,
      whatYouWillLearn,
    } = req.body;

    if (!title || !skillCategory || !price || !description) {
      return res.status(400).json({
        success: false,
        message: "Title, category, price and description are required",
      });
    }

    const learnArray =
      typeof whatYouWillLearn === "string"
        ? whatYouWillLearn.split(",").map((item) => item.trim())
        : Array.isArray(whatYouWillLearn)
        ? whatYouWillLearn
        : [];

    const course = await courseModel.create({
      title,
      subtitle,
      skillCategory,
      level,
      price,
      imageUrl,
      provider,
      description,
      whatYouWillLearn: learnArray,
      createdBy: req.user.userId,
    });

    res.status(201).json({ success: true, course });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Could not create course" });
  }
};

export const getCourses = async (req, res) => {
  try {
    const courses = await courseModel.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, courses });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Could not fetch courses" });
  }
};
