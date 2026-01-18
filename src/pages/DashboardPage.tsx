import React, { useState } from 'react';
import { useAppSelector } from '@/app/hooks';
import { useGetRecipesQuery, useDeleteRecipeMutation } from '@/features/recipes/recipesApi';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Card } from '@/components/ui/Card';
import { Loader } from '@/components/common/Loader';
import { Plus, Edit, Trash2, Clock, Star } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { RecipeForm } from '@/features/recipes/RecipeForm';
import { storage } from '@/utils/storage';
import { ACTIVITY_TYPES } from '@/utils/constants';

const DashboardPage: React.FC = () => {
  const { user } = useAppSelector((state) => state.auth);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const { data: recipesData, isLoading, refetch } = useGetRecipesQuery({ 
    limit: 50, 
    skip: 0 
  });
  
  const [deleteRecipeApi] = useDeleteRecipeMutation();

  // Get recipes from both API and local storage
  const apiRecipes = recipesData?.recipes || [];
  const localRecipes = storage.getLocalRecipes();
  const allRecipes = [...apiRecipes, ...localRecipes];

  const handleDelete = async (recipeId: number, recipeName: string, isLocal: boolean) => {
    toast.promise(
      new Promise(async (resolve, reject) => {
        try {
          setIsDeleting(true);
          
          if (isLocal) {
            // Delete from local storage
            storage.deleteLocalRecipe(recipeId);
          } else {
            // Delete from API (mock delete)
            await deleteRecipeApi(recipeId).unwrap();
          }
          
          storage.addActivity({
            type: ACTIVITY_TYPES.RECIPE_DELETE,
            user: user?.username,
            description: `${user?.firstName} deleted recipe: ${recipeName}`,
          });
          
          // Refetch to update the list
          refetch();
          setIsDeleting(false);
          resolve('Success');
        } catch (error) {
          setIsDeleting(false);
          reject(error);
        }
      }),
      {
        loading: `Deleting "${recipeName}"...`,
        success: `Recipe "${recipeName}" deleted successfully!`,
        error: 'Failed to delete recipe',
      }
    );
  };

  const handleEdit = (recipe: any) => {
    setSelectedRecipe(recipe);
    setIsEditModalOpen(true);
  };

  if (isLoading) return <Loader fullScreen />;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.firstName}!</p>
        </div>
        <Button onClick={() => setIsCreateModalOpen(true)}>
          <Plus className="mr-2" size={20} />
          Create Recipe
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Total Recipes</h3>
          <p className="text-3xl font-bold text-primary-600">{allRecipes.length}</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Your Recipes</h3>
          <p className="text-3xl font-bold text-green-600">{localRecipes.length}</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-gray-600 text-sm font-medium mb-2">Avg Rating</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {allRecipes.length > 0 
              ? (allRecipes.reduce((sum: number, r: any) => sum + (r.rating || 0), 0) / allRecipes.length).toFixed(1)
              : '0.0'}
          </p>
        </Card>
      </div>

      {/* Recipes Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold">All Recipes</h2>
        </div>
        
        {allRecipes.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="text-gray-500 mb-4">No recipes yet.</p>
            <Button onClick={() => setIsCreateModalOpen(true)}>
              <Plus className="mr-2" size={20} />
              Create Your First Recipe
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Recipe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cuisine
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Difficulty
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {allRecipes.map((recipe: any) => (
                  <tr key={recipe.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img
                          src={recipe.image}
                          alt={recipe.name}
                          className="w-12 h-12 rounded-lg object-cover mr-4"
                        />
                        <div>
                          <Link 
                            to={`/recipes/${recipe.id}`}
                            className="text-sm font-medium text-gray-900 hover:text-primary-600"
                          >
                            {recipe.name}
                          </Link>
                          <p className="text-sm text-gray-500">
                            {recipe.tags?.slice(0, 2).join(', ') || 'No tags'}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-gray-900">{recipe.cuisine}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-800' : 
                          recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'}`}>
                        {recipe.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <Clock size={16} className="mr-1" />
                        {recipe.prepTimeMinutes + recipe.cookTimeMinutes} min
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <Star size={16} className="mr-1 text-yellow-400 fill-current" />
                        {recipe.rating || 0}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(recipe)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Edit Recipe"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => handleDelete(recipe.id, recipe.name, recipe.isLocal)}
                          disabled={isDeleting}
                          className="text-red-600 hover:text-red-900 disabled:opacity-50"
                          title="Delete Recipe"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create Recipe Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Create New Recipe"
        size="xl"
      >
        <RecipeForm
          onSuccess={() => {
            setIsCreateModalOpen(false);
            refetch();
          }}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      {/* Edit Recipe Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedRecipe(null);
        }}
        title="Edit Recipe"
        size="xl"
      >
        <RecipeForm
          recipe={selectedRecipe}
          onSuccess={() => {
            setIsEditModalOpen(false);
            setSelectedRecipe(null);
            refetch();
          }}
          onCancel={() => {
            setIsEditModalOpen(false);
            setSelectedRecipe(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default DashboardPage;
