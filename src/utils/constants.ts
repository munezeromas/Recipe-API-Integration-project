export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  RECIPES: '/recipes',
  RECIPE_DETAIL: '/recipes/:id',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  ADMIN: '/admin',
  ADMIN_USERS: '/admin/users',
  ADMIN_RECIPES: '/admin/recipes',
  ADMIN_ACTIVITIES: '/admin/activities',
} as const;

export const RECIPE_DIFFICULTIES = ['Easy', 'Medium', 'Hard'] as const;

export const RECIPE_CUISINES = [
  'Italian',
  'Mexican',
  'Chinese',
  'Japanese',
  'Indian',
  'Thai',
  'French',
  'Greek',
  'Spanish',
  'American',
  'Mediterranean',
  'Korean',
  'Vietnamese',
  'Other',
];

export const MEAL_TYPES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Snack',
  'Dessert',
  'Appetizer',
  'Side Dish',
];

export const PAGINATION = {
  DEFAULT_LIMIT: 12,
  DEFAULT_SKIP: 0,
};

export const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'rating', label: 'Rating' },
  { value: 'caloriesPerServing', label: 'Calories' },
  { value: 'prepTimeMinutes', label: 'Prep Time' },
  { value: 'cookTimeMinutes', label: 'Cook Time' },
];

export const ORDER_OPTIONS = [
  { value: 'asc', label: 'Ascending' },
  { value: 'desc', label: 'Descending' },
];

// Admin credentials (for demo purposes)
export const ADMIN_CREDENTIALS = {
  username: 'emilys',
  password: 'emilyspass',
};

// Activity types for tracking
export const ACTIVITY_TYPES = {
  USER_LOGIN: 'user_login',
  USER_LOGOUT: 'user_logout',
  USER_REGISTER: 'user_register',
  RECIPE_CREATE: 'recipe_create',
  RECIPE_UPDATE: 'recipe_update',
  RECIPE_DELETE: 'recipe_delete',
  USER_CREATE: 'user_create',
  USER_UPDATE: 'user_update',
  USER_DELETE: 'user_delete',
} as const;
