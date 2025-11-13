import React from "react";
import axios from "axios";

export default function CourseCard({ course, onAdded }) {
  const token = localStorage.getItem("token");

  const handleAddToCart = async () => {
    if (!token) {
      alert("Please login to add to cart");
      return;
    }
    try {
      await axios.post(
        "http://localhost:5001/api/cart/add",
        {
          courseId: course._id,
          title: course.title,
          price: course.price,
          imageUrl: course.imageUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            client: "not-browser",
          },
        }
      );
      if (onAdded) onAdded();
      alert("Added to cart");
    } catch (error) {
      console.error(error);
      alert(
        error?.response?.data?.message || "Error adding to cart. Try again."
      );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col border border-slate-100">
      {course.imageUrl && (
        <img
          src={course.imageUrl}
          alt={course.title}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs font-semibold text-emerald-600 uppercase mb-1">
          {course.skillCategory} • {course.level}
        </p>
        <h2 className="font-bold text-lg text-slate-900 mb-1">
          {course.title}
        </h2>
        {course.subtitle && (
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">
            {course.subtitle}
          </p>
        )}
        <p className="text-sm text-gray-500 line-clamp-3 mb-3">
          {course.description}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-emerald-600 font-semibold">
            NPR {course.price}
          </span>
        </div>
      </div>

      <div className="px-4 pb-4 flex gap-2">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-indigo-600 text-white text-sm py-2 rounded-lg hover:bg-indigo-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
