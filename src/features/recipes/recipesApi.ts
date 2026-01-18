import { apiSlice } from '@/app/apiSlice';
import {
  Recipe,
  RecipesResponse,
  RecipeFormData,
} from '@/types/recipe.types';
import { PaginationParams, SortParams, SearchParams } from '@/types/api.types';

interface RecipeQueryParams extends PaginationParams, SortParams, SearchParams {
  tag?: string;
  mealType?: string;
}

export const recipesApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get all recipes with pagination, search, and sorting
    getRecipes: builder.query<RecipesResponse, RecipeQueryParams>({
      query: ({ limit = 12, skip = 0, sortBy, order, q, tag, mealType }) => {
        const params = new URLSearchParams();
        params.append('limit', limit.toString());
        params.append('skip', skip.toString());
        
        if (sortBy) params.append('sortBy', sortBy);
        if (order) params.append('order', order);
        if (q) params.append('q', q);
        
        let url = '/recipes';
        
        if (q) {
          url = `/recipes/search?${params.toString()}`;
        } else if (tag) {
          url = `/recipes/tag/${tag}?${params.toString()}`;
        } else if (mealType) {
          url = `/recipes/meal-type/${mealType}?${params.toString()}`;
        } else {
          url = `/recipes?${params.toString()}`;
        }
        
        return url;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.recipes.map(({ id }) => ({
                type: 'Recipe' as const,
                id,
              })),
              { type: 'Recipes', id: 'LIST' },
            ]
          : [{ type: 'Recipes', id: 'LIST' }],
    }),

    // Get single recipe by ID
    getRecipeById: builder.query<Recipe, number>({
      query: (id) => `/recipes/${id}`,
      providesTags: (result, error, id) => [{ type: 'Recipe', id }],
    }),

    // Get recipe tags
    getRecipeTags: builder.query<string[], void>({
      query: () => '/recipes/tags',
    }),

    // Search recipes
    searchRecipes: builder.query<RecipesResponse, string>({
      query: (searchTerm) => `/recipes/search?q=${searchTerm}`,
      providesTags: [{ type: 'Recipes', id: 'SEARCH' }],
    }),

    // Create recipe (requires auth)
    addRecipe: builder.mutation<Recipe, RecipeFormData>({
      query: (recipe) => ({
        url: '/recipes/add',
        method: 'POST',
        body: recipe,
      }),
      invalidatesTags: [{ type: 'Recipes', id: 'LIST' }],
    }),

    // Update recipe (requires auth)
    updateRecipe: builder.mutation<Recipe, { id: number; data: Partial<RecipeFormData> }>({
      query: ({ id, data }) => ({
        url: `/recipes/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Recipe', id },
        { type: 'Recipes', id: 'LIST' },
      ],
    }),

    // Delete recipe (requires auth)
    deleteRecipe: builder.mutation<{ isDeleted: boolean; deletedOn: string }, number>({
      query: (id) => ({
        url: `/recipes/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Recipe', id },
        { type: 'Recipes', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetRecipesQuery,
  useGetRecipeByIdQuery,
  useGetRecipeTagsQuery,
  useSearchRecipesQuery,
  useAddRecipeMutation,
  useUpdateRecipeMutation,
  useDeleteRecipeMutation,
} = recipesApi;
