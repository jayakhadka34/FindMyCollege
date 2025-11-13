const FACULTIES = ['Science', 'Engineering', 'Medicine', 'Management'];

export default function Filters({ selectedFilters, onToggle }) {
  return (
    <div className="flex flex-wrap gap-3 my-4">
      {FACULTIES.map(faculty => (
        <button
          key={faculty}
          onClick={() => onToggle(faculty)}
          className={`px-4 py-2 rounded-lg border transition ${
            selectedFilters.includes(faculty)
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          {faculty}
        </button>
      ))}
    </div>
  );
}
