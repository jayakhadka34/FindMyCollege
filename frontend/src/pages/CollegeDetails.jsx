import { useParams, Link } from 'react-router-dom';
import colleges from '../data/colleges.json';

export default function CollegeDetails() {
  const { id } = useParams();
  const college = colleges.find(c => c.id.toString() === id);

  if (!college) return <p className="text-center text-gray-500">College not found.</p>;

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-2xl font-bold text-blue-700 mb-2">{college.name}</h1>
      <p className="text-gray-700 mb-1">Faculty: {college.faculty}</p>
      <p className="text-gray-700 mb-1">Location: {college.location}</p>
      <p className="text-gray-700 mb-1">Programs: {college.programs.join(', ')}</p>
      <Link to="/" className="text-blue-600 hover:underline mt-4 block">← Back to Home</Link>
    </div>
  );
}
