// src/api/searchUniversities.js
import axios from "axios";

export async function searchUniversities(query, filters) {
  const res = await axios.get("http://localhost:5001/api/colleges");
  const colleges = res.data.colleges || [];

  // Simple filtering on frontend (you can improve later)
  let filtered = colleges;

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.faculty.toLowerCase().includes(q) ||
        (c.programs || [])
          .join(" ")
          .toLowerCase()
          .includes(q)
    );
  }

  // Example: if your filters are like ["Science", "Engineering"]
  if (filters && filters.length > 0) {
    filtered = filtered.filter((c) => filters.includes(c.faculty));
  }

  return filtered;
}
