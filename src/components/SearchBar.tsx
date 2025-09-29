// Search bar component for filtering posts
import React from 'react';
import { Search, X } from 'lucide-react';
import { useBlog } from '../context/BlogContext';
import { useDebounce } from '../hooks/useDebounce';

export const SearchBar: React.FC = () => {
  const { searchTerm, setSearchTerm } = useBlog();
  const [inputValue, setInputValue] = React.useState(searchTerm);
  
  // Debounce search input to avoid excessive filtering
  const debouncedSearchTerm = useDebounce(inputValue, 300);

  React.useEffect(() => {
    setSearchTerm(debouncedSearchTerm);
  }, [debouncedSearchTerm, setSearchTerm]);

  const handleClear = () => {
    setInputValue('');
    setSearchTerm('');
  };

  return (
    <div className="relative mb-6">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search posts by title or content..."
        className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
      />
      {inputValue && (
        <button
          onClick={handleClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </div>
  );
};