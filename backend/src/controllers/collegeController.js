import collegeModel from "../models/collegeModel.js";

export const createCollege = async (req, res) => {
  try {
    const { name, faculty, location, programs, imageUrl } = req.body;

    if (!name || !faculty || !location) {
      return res
        .status(400)
        .json({ success: false, message: "Name, faculty, and location are required" });
    }

    const programsArray =
      typeof programs === "string"
        ? programs.split(",").map((p) => p.trim())
        : Array.isArray(programs)
        ? programs
        : [];

    const college = await collegeModel.create({
      name,
      faculty,
      location,
      programs: programsArray,
      imageUrl,
      createdBy: req.user.userId, // from identifier middleware (admin)
    });

    res.status(201).json({ success: true, college });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Could not create college" });
  }
};

export const getColleges = async (req, res) => {
  try {
    const colleges = await collegeModel.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, colleges });
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ success: false, message: "Could not fetch colleges" });
  }
};
