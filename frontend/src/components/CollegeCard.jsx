import { Link } from 'react-router-dom';

export default function CollegeCard({ college }) {
  return (
    <div className="border rounded-xl p-4 shadow-md bg-white hover:shadow-lg transition">
      <h3 className="text-lg font-bold text-blue-700">{college.name}</h3>
      <p className="text-gray-700">{college.faculty}</p>
      <p className="text-sm text-gray-500">{college.location}</p>
      <Link to={`/college/${college.id}`} className="text-blue-600 text-sm hover:underline">
        View Details →
      </Link>
    </div>
  );
}
