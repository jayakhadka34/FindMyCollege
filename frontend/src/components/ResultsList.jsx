import CollegeCard from "./CollegeCard";

export default function ResultsList({ results, isLoading, error }) {
  if (isLoading)
    return <p className="text-center text-gray-500">Loading...</p>;

  if (error)
    return <p className="text-red-600 text-center">{error}</p>;

  if (!results || results.length === 0)
    return (
      <p className="text-center text-gray-500">
        No colleges found.
      </p>
    );

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      {results.map((college) => (
        <CollegeCard
          key={college._id || college.id} // supports both static + DB
          college={college}
        />
      ))}
    </div>
  );
}
