import { useState, useCallback, useEffect } from 'react';
import { searchUniversities } from '../api/searchUniversities';
import { useDebounce } from '../utils/useDebounce.js';

export function useUniversitySearch() {
  const [query, setQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const debouncedQuery = useDebounce(query, 300);

  const fetchResults = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await searchUniversities(debouncedQuery, selectedFilters);
      setResults(data);
    } catch (error) {
      setError('Error fetching data');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedQuery, selectedFilters]);

  useEffect(() => {
    fetchResults();
  }, [debouncedQuery, selectedFilters, fetchResults]);

  const handleSearch = useCallback((searchQuery) => {
    setQuery(searchQuery);
  }, []);

  const handleFilterToggle = useCallback((filter) => {
    setSelectedFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  }, []);

  return {
    query,
    selectedFilters,
    results,
    isLoading,
    error,
    handleSearch,
    handleFilterToggle
  };
}
