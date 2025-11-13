import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Course title is required"],
      trim: true,
    },
    subtitle: {
      type: String,
      trim: true,
    },
    skillCategory: {
      type: String, // e.g. "Web Development", "Data Science", "Soft Skills"
      required: [true, "Skill category is required"],
      trim: true,
    },
    level: {
      type: String, // Beginner / Intermediate / Advanced
      default: "Beginner",
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
    provider: {
      type: String, // e.g. "Udemy-style", "In-house"
      default: "FindMyCollege Courses",
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    whatYouWillLearn: [
      {
        type: String,
        trim: true,
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel",
      required: true,
    },
  },
  { timestamps: true }
);

const courseModel = mongoose.model("courseModel", courseSchema);
export default courseModel;
