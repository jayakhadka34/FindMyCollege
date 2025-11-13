import mongoose from "mongoose";

const collegeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "College name is required"],
      trim: true,
    },
    faculty: {
      type: String,
      required: [true, "Faculty is required"], // e.g. Science, Engineering
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"], // e.g. Kathmandu
      trim: true,
    },
    programs: [
      {
        type: String, // e.g. "BSc CSIT"
        trim: true,
      },
    ],
    imageUrl: {
      type: String, // URL of the college image
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel", // admin who added it
      required: true,
    },
  },
  { timestamps: true }
);

const collegeModel = mongoose.model("collegeModel", collegeSchema);
export default collegeModel;
