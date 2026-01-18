import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { validateRecipeForm } from '@/utils/validation';
import { RECIPE_DIFFICULTIES, RECIPE_CUISINES } from '@/utils/constants';
import { Plus, X } from 'lucide-react';
import { storage } from '@/utils/storage';
import { useAppSelector } from '@/app/hooks';
import { ACTIVITY_TYPES } from '@/utils/constants';
import { toast } from 'sonner';

interface RecipeFormProps {
  recipe?: any;
  onSuccess: () => void;
  onCancel: () => void;
}

export const RecipeForm: React.FC<RecipeFormProps> = ({
  recipe,
  onSuccess,
  onCancel,
}) => {
  const { user } = useAppSelector((state) => state.auth);
  const [formData, setFormData] = useState({
    name: '',
    ingredients: [''],
    instructions: [''],
    prepTimeMinutes: 0,
    cookTimeMinutes: 0,
    servings: 1,
    difficulty: 'Easy' as 'Easy' | 'Medium' | 'Hard',
    cuisine: '',
    caloriesPerServing: 0,
    tags: [''],
    image: '',
    mealType: [''],
  });
  const [errors, setErrors] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (recipe) {
      setFormData({
        name: recipe.name || '',
        ingredients: recipe.ingredients || [''],
        instructions: recipe.instructions || [''],
        prepTimeMinutes: recipe.prepTimeMinutes || 0,
        cookTimeMinutes: recipe.cookTimeMinutes || 0,
        servings: recipe.servings || 1,
        difficulty: recipe.difficulty || 'Easy',
        cuisine: recipe.cuisine || '',
        caloriesPerServing: recipe.caloriesPerServing || 0,
        tags: recipe.tags || [''],
        image: recipe.image || '',
        mealType: recipe.mealType || [''],
      });
    }
  }, [recipe]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleArrayChange = (field: 'ingredients' | 'instructions' | 'tags' | 'mealType', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({ ...formData, [field]: newArray });
  };

  const addArrayItem = (field: 'ingredients' | 'instructions' | 'tags' | 'mealType') => {
    setFormData({ ...formData, [field]: [...formData[field], ''] });
  };

  const removeArrayItem = (field: 'ingredients' | 'instructions' | 'tags' | 'mealType', index: number) => {
    const newArray = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: newArray.length > 0 ? newArray : [''] });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanedData = {
      ...formData,
      ingredients: formData.ingredients.filter(i => i.trim() !== ''),
      instructions: formData.instructions.filter(i => i.trim() !== ''),
      tags: formData.tags.filter(t => t.trim() !== ''),
      mealType: formData.mealType.filter(m => m.trim() !== ''),
      prepTimeMinutes: Number(formData.prepTimeMinutes),
      cookTimeMinutes: Number(formData.cookTimeMinutes),
      servings: Number(formData.servings),
      caloriesPerServing: Number(formData.caloriesPerServing),
    };

    const validationErrors = validateRecipeForm(cleanedData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      if (recipe && recipe.isLocal) {
        // Update local recipe
        storage.updateLocalRecipe(recipe.id, cleanedData);
        storage.addActivity({
          type: ACTIVITY_TYPES.RECIPE_UPDATE,
          user: user?.username,
          description: `${user?.firstName} updated recipe: ${cleanedData.name}`,
        });
        toast.success('Recipe updated successfully!');
      } else if (recipe) {
        // Can't update API recipes, but we can show success for demo
        toast.info('API recipes cannot be modified');
      } else {
        // Create new recipe in local storage
        storage.addLocalRecipe(cleanedData);
        storage.addActivity({
          type: ACTIVITY_TYPES.RECIPE_CREATE,
          user: user?.username,
          description: `${user?.firstName} created recipe: ${cleanedData.name}`,
        });
        toast.success('Recipe created successfully!');
      }
      
      onSuccess();
    } catch (error) {
      console.error('Failed to save recipe:', error);
      toast.error('Failed to save recipe');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto px-2">
      <Input
        label="Recipe Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="e.g., Chocolate Chip Cookies"
      />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cuisine</label>
          <select
            name="cuisine"
            value={formData.cuisine}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            <option value="">Select cuisine</option>
            {RECIPE_CUISINES.map((cuisine) => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
          <select
            name="difficulty"
            value={formData.difficulty}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
          >
            {RECIPE_DIFFICULTIES.map((difficulty) => (
              <option key={difficulty} value={difficulty}>
                {difficulty}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Input
          label="Prep Time (min)"
          name="prepTimeMinutes"
          type="number"
          value={formData.prepTimeMinutes}
          onChange={handleChange}
          error={errors.prepTimeMinutes}
        />
        <Input
          label="Cook Time (min)"
          name="cookTimeMinutes"
          type="number"
          value={formData.cookTimeMinutes}
          onChange={handleChange}
          error={errors.cookTimeMinutes}
        />
        <Input
          label="Servings"
          name="servings"
          type="number"
          value={formData.servings}
          onChange={handleChange}
          error={errors.servings}
        />
      </div>

      <Input
        label="Calories per Serving"
        name="caloriesPerServing"
        type="number"
        value={formData.caloriesPerServing}
        onChange={handleChange}
      />

      <Input
        label="Image URL"
        name="image"
        value={formData.image}
        onChange={handleChange}
        placeholder="https://example.com/image.jpg"
      />

      {/* Ingredients */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Ingredients</label>
        {formData.ingredients.map((ingredient, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={ingredient}
              onChange={(e) => handleArrayChange('ingredients', index, e.target.value)}
              placeholder={`Ingredient ${index + 1}`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            {formData.ingredients.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('ingredients', index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <X size={20} />
              </button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addArrayItem('ingredients')}
        >
          <Plus size={16} className="mr-1" />
          Add Ingredient
        </Button>
      </div>

      {/* Instructions */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Instructions</label>
        {formData.instructions.map((instruction, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <textarea
              value={instruction}
              onChange={(e) => handleArrayChange('instructions', index, e.target.value)}
              placeholder={`Step ${index + 1}`}
              rows={2}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            {formData.instructions.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('instructions', index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <X size={20} />
              </button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addArrayItem('instructions')}
        >
          <Plus size={16} className="mr-1" />
          Add Step
        </Button>
      </div>

      {/* Tags */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
        {formData.tags.map((tag, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={tag}
              onChange={(e) => handleArrayChange('tags', index, e.target.value)}
              placeholder={`Tag ${index + 1}`}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
            />
            {formData.tags.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem('tags', index)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <X size={20} />
              </button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => addArrayItem('tags')}
        >
          <Plus size={16} className="mr-1" />
          Add Tag
        </Button>
      </div>

      <div className="flex gap-4 pt-4 border-t">
        <Button type="submit" isLoading={isLoading} className="flex-1">
          {recipe ? 'Update Recipe' : 'Create Recipe'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
          Cancel
        </Button>
      </div>
    </form>
  );
};
