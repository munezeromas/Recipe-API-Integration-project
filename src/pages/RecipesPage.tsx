import React, { useState } from 'react';
import { useGetRecipesQuery } from '@/features/recipes/recipesApi';
import { SearchBar } from '@/components/common/SearchBar';
import { Pagination } from '@/components/common/Pagination';
import { Loader } from '@/components/common/Loader';
import { Card } from '@/components/ui/Card';
import { Link } from 'react-router-dom';
import { Clock, Star } from 'lucide-react';
import { PAGINATION, SORT_OPTIONS, ORDER_OPTIONS } from '@/utils/constants';

const RecipesPage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');

  const { data, isLoading, isFetching } = useGetRecipesQuery({
    limit: PAGINATION.DEFAULT_LIMIT,
    skip: (page - 1) * PAGINATION.DEFAULT_LIMIT,
    q: search || undefined,
    sortBy,
    order,
  });

  const totalPages = data ? Math.ceil(data.total / PAGINATION.DEFAULT_LIMIT) : 1;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">All Recipes</h1>

      {/* Filters */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <SearchBar onSearch={setSearch} placeholder="Search recipes..." />
        
        <div className="flex gap-4">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                Sort by: {option.label}
              </option>
            ))}
          </select>
          
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value as 'asc' | 'desc')}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {ORDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Loading State */}
      {(isLoading || isFetching) && <Loader />}

      {/* Recipes Grid */}
      {!isLoading && data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.recipes.map((recipe) => (
              <Link key={recipe.id} to={`/recipes/${recipe.id}`}>
                <Card hover>
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2">{recipe.name}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                      <span>{recipe.cuisine}</span>
                      <span className="font-medium">{recipe.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-500">
                        <Clock size={16} className="mr-1" />
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                      </div>
                      <div className="flex items-center text-yellow-500">
                        <Star size={16} className="mr-1 fill-current" />
                        {recipe.rating}
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}

      {/* Empty State */}
      {!isLoading && data && data.recipes.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No recipes found</p>
        </div>
      )}
    </div>
  );
};

export default RecipesPage;
