const STORAGE_KEYS = {
  AUTH_TOKEN: 'mas_recipes_auth_token',
  REFRESH_TOKEN: 'mas_recipes_refresh_token',
  USER: 'mas_recipes_user',
  REGISTERED_USERS: 'mas_recipes_registered_users',
  ACTIVITIES: 'mas_recipes_activities',
  LOCAL_RECIPES: 'mas_recipes_local_recipes',
} as const;

export const storage = {
  getToken: (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },
  
  setToken: (token: string): void => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },
  
  removeToken: (): void => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  getRefreshToken: (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
  },
  
  setRefreshToken: (token: string): void => {
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
  },
  
  removeRefreshToken: (): void => {
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  getUser: () => {
    const user = localStorage.getItem(STORAGE_KEYS.USER);
    return user ? JSON.parse(user) : null;
  },
  
  setUser: (user: any): void => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },
  
  removeUser: (): void => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  getRegisteredUsers: () => {
    const users = localStorage.getItem(STORAGE_KEYS.REGISTERED_USERS);
    return users ? JSON.parse(users) : [];
  },
  
  setRegisteredUsers: (users: any[]): void => {
    localStorage.setItem(STORAGE_KEYS.REGISTERED_USERS, JSON.stringify(users));
  },

  addRegisteredUser: (user: any): void => {
    const users = storage.getRegisteredUsers();
    users.push(user);
    storage.setRegisteredUsers(users);
  },

  updateRegisteredUser: (userId: number, updatedData: any): void => {
    const users = storage.getRegisteredUsers();
    const index = users.findIndex((u: any) => u.id === userId);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedData };
      storage.setRegisteredUsers(users);
    }
  },

  deleteRegisteredUser: (userId: number): void => {
    const users = storage.getRegisteredUsers();
    const filtered = users.filter((u: any) => u.id !== userId);
    storage.setRegisteredUsers(filtered);
  },

  getLocalRecipes: () => {
    const recipes = localStorage.getItem(STORAGE_KEYS.LOCAL_RECIPES);
    return recipes ? JSON.parse(recipes) : [];
  },

  addLocalRecipe: (recipe: any): void => {
    const recipes = storage.getLocalRecipes();
    const newRecipe = {
      ...recipe,
      id: Date.now(),
      isLocal: true,
      rating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    };
    recipes.unshift(newRecipe);
    localStorage.setItem(STORAGE_KEYS.LOCAL_RECIPES, JSON.stringify(recipes));
  },

  updateLocalRecipe: (recipeId: number, updatedData: any): void => {
    const recipes = storage.getLocalRecipes();
    const index = recipes.findIndex((r: any) => r.id === recipeId);
    if (index !== -1) {
      recipes[index] = { ...recipes[index], ...updatedData };
      localStorage.setItem(STORAGE_KEYS.LOCAL_RECIPES, JSON.stringify(recipes));
    }
  },

  deleteLocalRecipe: (recipeId: number): void => {
    const recipes = storage.getLocalRecipes();
    const filtered = recipes.filter((r: any) => r.id !== recipeId);
    localStorage.setItem(STORAGE_KEYS.LOCAL_RECIPES, JSON.stringify(filtered));
  },

  getActivities: () => {
    const activities = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
    return activities ? JSON.parse(activities) : [];
  },
  
  addActivity: (activity: any): void => {
    const activities = storage.getActivities();
    activities.unshift({
      ...activity,
      timestamp: new Date().toISOString(),
      id: Date.now(),
    });
    if (activities.length > 100) {
      activities.pop();
    }
    localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
  },

  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  },
};
