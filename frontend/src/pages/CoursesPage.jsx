import React, { useEffect, useState } from "react";
import axios from "axios";
import CourseCard from "../components/CourseCard";

export default function CoursesPage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await axios.get("http://localhost:5001/api/courses");
        setCourses(res.data.courses || []);
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  if (loading)
    return <p className="text-center text-gray-500 mt-6">Loading courses...</p>;

  if (courses.length === 0)
    return <p className="text-center mt-6 text-gray-500">No courses available</p>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map(c => (
        // <CourseCard key={course._id} course={course} />
        <CourseCard key={c._id} course={c} />

      ))}
    </div>
  );
}
