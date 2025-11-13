// imports at top
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { token } = useAuth();

  // --- existing college states here (if you have) ---

  // 🔹 Courses state
  const [courses, setCourses] = useState([]);
  const [cTitle, setCTitle] = useState("");
  const [cSubtitle, setCSubtitle] = useState("");
  const [cCategory, setCCategory] = useState("");
  const [cLevel, setCLevel] = useState("Beginner");
  const [cPrice, setCPrice] = useState("");
  const [cImageUrl, setCImageUrl] = useState("");
  const [cProvider, setCProvider] = useState("FindMyCollege Courses");
  const [cDescription, setCDescription] = useState("");
  const [cLearn, setCLearn] = useState("");
  const [courseLoading, setCourseLoading] = useState(false);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5001/api/courses");
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error("Error fetching courses", err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleCourseCreate = async (e) => {
    e.preventDefault();
    if (!cTitle.trim() || !cCategory.trim() || !cPrice || !cDescription.trim())
      return;

    try {
      setCourseLoading(true);
      await axios.post(
        "http://localhost:5001/api/courses",
        {
          title: cTitle,
          subtitle: cSubtitle,
          skillCategory: cCategory,
          level: cLevel,
          price: Number(cPrice),
          imageUrl: cImageUrl,
          provider: cProvider,
          description: cDescription,
          whatYouWillLearn: cLearn, // comma separated string
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCTitle("");
      setCSubtitle("");
      setCCategory("");
      setCLevel("Beginner");
      setCPrice("");
      setCImageUrl("");
      setCProvider("FindMyCollege Courses");
      setCDescription("");
      setCLearn("");
      await fetchCourses();
    } catch (err) {
      console.error("Error creating course", err);
      alert("Failed to create course (are you admin & logged in?)");
    } finally {
      setCourseLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pt-24 pb-12 px-4 space-y-10">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

      {/* --- your old college section here --- */}

      {/* 🔹 COURSES SECTION */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Courses</h2>

        {/* Create Course Form */}
        <form
          onSubmit={handleCourseCreate}
          className="grid gap-4 bg-white p-6 rounded-xl shadow"
        >
          <div>
            <label className="block text-sm font-medium mb-1">Course Title</label>
            <input
              className="w-full border px-3 py-2 rounded"
              value={cTitle}
              onChange={(e) => setCTitle(e.target.value)}
              placeholder="Complete Web Development Bootcamp"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Subtitle</label>
            <input
              className="w-full border px-3 py-2 rounded"
              value={cSubtitle}
              onChange={(e) => setCSubtitle(e.target.value)}
              placeholder="Learn HTML, CSS, JavaScript, React and Node.js from scratch"
            />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Skill Category
              </label>
              <input
                className="w-full border px-3 py-2 rounded"
                value={cCategory}
                onChange={(e) => setCCategory(e.target.value)}
                placeholder="Web Development / Data Science / Design"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Level</label>
              <select
                className="w-full border px-3 py-2 rounded"
                value={cLevel}
                onChange={(e) => setCLevel(e.target.value)}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Price (NPR)</label>
              <input
                type="number"
                className="w-full border px-3 py-2 rounded"
                value={cPrice}
                onChange={(e) => setCPrice(e.target.value)}
                placeholder="1299"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Image URL</label>
            <input
              className="w-full border px-3 py-2 rounded"
              value={cImageUrl}
              onChange={(e) => setCImageUrl(e.target.value)}
              placeholder="https://example.com/course-image.jpg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Provider</label>
            <input
              className="w-full border px-3 py-2 rounded"
              value={cProvider}
              onChange={(e) => setCProvider(e.target.value)}
              placeholder="Udemy-like, In-house, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              className="w-full border px-3 py-2 rounded"
              rows={3}
              value={cDescription}
              onChange={(e) => setCDescription(e.target.value)}
              placeholder="Full description of the course, who it's for, what is covered, etc."
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              What you'll learn{" "}
              <span className="text-gray-400">(comma separated)</span>
            </label>
            <input
              className="w-full border px-3 py-2 rounded"
              value={cLearn}
              onChange={(e) => setCLearn(e.target.value)}
              placeholder="Build real-world projects, Understand React hooks, Deploy apps..."
            />
          </div>

          <button
            type="submit"
            disabled={courseLoading}
            className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 disabled:opacity-60"
          >
            {courseLoading ? "Saving..." : "Add Course"}
          </button>
        </form>

        {/* Course List */}
        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <div
              key={c._id}
              className="bg-slate-900 text-white rounded-xl overflow-hidden shadow-lg flex flex-col"
            >
              {c.imageUrl && (
                <img
                  src={c.imageUrl}
                  alt={c.title}
                  className="w-full h-40 object-cover"
                />
              )}
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs text-emerald-300 font-semibold uppercase mb-1">
                  {c.skillCategory} • {c.level}
                </p>
                <h3 className="font-bold text-lg mb-1">{c.title}</h3>
                {c.subtitle && (
                  <p className="text-sm text-slate-300 mb-2 line-clamp-2">
                    {c.subtitle}
                  </p>
                )}
                <p className="mt-auto text-emerald-300 font-semibold">
                  NPR {c.price}
                </p>
              </div>
            </div>
          ))}

          {courses.length === 0 && (
            <p className="text-gray-500 text-sm">No courses added yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
