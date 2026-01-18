import React from 'react';
import { useParams } from 'react-router-dom';
import { useGetRecipeByIdQuery } from '@/features/recipes/recipesApi';
import { Loader } from '@/components/common/Loader';
import { Clock, Users, ChefHat } from 'lucide-react';

const RecipeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: recipe, isLoading } = useGetRecipeByIdQuery(Number(id));

  if (isLoading) return <Loader fullScreen />;
  if (!recipe) return <div>Recipe not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-96 object-cover rounded-lg mb-8"
        />
        
        <h1 className="text-4xl font-bold mb-4">{recipe.name}</h1>
        
        <div className="flex gap-6 mb-8 text-gray-600">
          <div className="flex items-center">
            <Clock className="mr-2" size={20} />
            {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
          </div>
          <div className="flex items-center">
            <Users className="mr-2" size={20} />
            {recipe.servings} servings
          </div>
          <div className="flex items-center">
            <ChefHat className="mr-2" size={20} />
            {recipe.difficulty}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
            <ul className="list-disc list-inside space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold mb-4">Instructions</h2>
            <ol className="list-decimal list-inside space-y-2">
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;
