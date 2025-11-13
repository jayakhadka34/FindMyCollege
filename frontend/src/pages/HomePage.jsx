// import React from 'react'
// import Navbar from '../components/Navbar'
// import Hero from './Hero'

// const HomePage = () => {
//   return (
//    <div>
//     <Navbar/>
//     <Hero/>
    
//    </div>
//   )
// }

// export default HomePage

import { useUniversitySearch } from '../hooks/useUniversitySearch';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import ResultsList from '../components/ResultsList';

export default function Home() {
  const {
    query,
    selectedFilters,
    results,
    isLoading,
    error,
    handleSearch,
    handleFilterToggle
  } = useUniversitySearch();

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">Find TU Colleges</h1>
      <SearchBar query={query} onSearch={handleSearch} />
      <Filters selectedFilters={selectedFilters} onToggle={handleFilterToggle} />
      <ResultsList results={results} isLoading={isLoading} error={error} />
    </div>
  );
}
