import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, Users, Star } from 'lucide-react';
import { useGetRecipesQuery } from '@/features/recipes/recipesApi';
import { Button } from '@/components/ui/Button';
import { Loader } from '@/components/common/Loader';
import { ROUTES } from '@/utils/constants';

const LandingPage: React.FC = () => {
  const { data, isLoading } = useGetRecipesQuery({ limit: 6, skip: 0 });

  return (
    <div>
      {/* Hero Section with Full Background Image */}
      <section 
        className="relative text-white py-32 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://i.pinimg.com/1200x/aa/40/5a/aa405a221bdb873c0e27875807c4c165.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50" />
        
        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 drop-shadow-2xl">
              Welcome to MAS'S RECIPES
            </h1>
            <p className="text-xl md:text-2xl mb-8 drop-shadow-lg">
              Discover, create, and share amazing recipes from around the world
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={ROUTES.RECIPES}>
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 shadow-xl hover:shadow-2xl transition-all"
                >
                  <Search className="mr-2" size={20} />
                  Explore Recipes
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 shadow-xl hover:shadow-2xl transition-all"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* Featured Recipes Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Featured Recipes</h2>
          {isLoading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.recipes.slice(0, 6).map((recipe) => (
                <Link
                  key={recipe.id}
                  to={`/recipes/${recipe.id}`}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-1"
                >
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold mb-2 text-gray-900">{recipe.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {recipe.cuisine} • {recipe.difficulty}
                    </p>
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
                </Link>
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link to={ROUTES.RECIPES}>
              <Button size="lg" className="bg-primary-600 hover:bg-primary-700">
                View All Recipes
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;