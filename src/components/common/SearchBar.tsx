import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { debounce } from '@/utils/helpers';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  delay?: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search...',
  delay = 500,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const debouncedSearch = debounce(() => {
      onSearch(searchTerm);
    }, delay);

    debouncedSearch();
  }, [searchTerm, onSearch, delay]);

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="text-gray-400" size={20} />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
      />
    </div>
  );
};
