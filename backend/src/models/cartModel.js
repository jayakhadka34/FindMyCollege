import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel",
      required: true,
    },
    items: [
      {
        courseId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "courseModel",
        },
        title: String,
        price: Number,
        imageUrl: String,
      },
    ],
  },
  { timestamps: true }
);

const cartModel = mongoose.model("cartModel", cartSchema);
export default cartModel;
