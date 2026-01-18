export const validation = {
  email: (email: string): string | null => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Invalid email format';
    return null;
  },

  password: (password: string): string | null => {
    if (!password) return 'Password is required';
    if (password.length < 6) return 'Password must be at least 6 characters';
    return null;
  },

  username: (username: string): string | null => {
    if (!username) return 'Username is required';
    if (username.length < 3) return 'Username must be at least 3 characters';
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
      return 'Username can only contain letters, numbers, and underscores';
    }
    return null;
  },

  required: (value: any, fieldName: string): string | null => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName} is required`;
    }
    return null;
  },

  minLength: (value: string, min: number, fieldName: string): string | null => {
    if (value.length < min) {
      return `${fieldName} must be at least ${min} characters`;
    }
    return null;
  },

  number: (value: any, fieldName: string): string | null => {
    if (isNaN(value) || value === '') {
      return `${fieldName} must be a number`;
    }
    return null;
  },

  minValue: (value: number, min: number, fieldName: string): string | null => {
    if (value < min) {
      return `${fieldName} must be at least ${min}`;
    }
    return null;
  },

  arrayNotEmpty: (arr: any[], fieldName: string): string | null => {
    if (!arr || arr.length === 0) {
      return `${fieldName} must have at least one item`;
    }
    return null;
  },
};

export const validateLoginForm = (username: string, password: string) => {
  const errors: { username?: string; password?: string } = {};
  
  const usernameError = validation.username(username);
  if (usernameError) errors.username = usernameError;
  
  const passwordError = validation.password(password);
  if (passwordError) errors.password = passwordError;
  
  return errors;
};

export const validateRegisterForm = (data: {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}) => {
  const errors: any = {};
  
  const usernameError = validation.username(data.username);
  if (usernameError) errors.username = usernameError;
  
  const emailError = validation.email(data.email);
  if (emailError) errors.email = emailError;
  
  const passwordError = validation.password(data.password);
  if (passwordError) errors.password = passwordError;
  
  const firstNameError = validation.required(data.firstName, 'First name');
  if (firstNameError) errors.firstName = firstNameError;
  
  const lastNameError = validation.required(data.lastName, 'Last name');
  if (lastNameError) errors.lastName = lastNameError;
  
  return errors;
};

export const validateRecipeForm = (data: any) => {
  const errors: any = {};
  
  const nameError = validation.required(data.name, 'Recipe name');
  if (nameError) errors.name = nameError;
  
  const ingredientsError = validation.arrayNotEmpty(data.ingredients, 'Ingredients');
  if (ingredientsError) errors.ingredients = ingredientsError;
  
  const instructionsError = validation.arrayNotEmpty(data.instructions, 'Instructions');
  if (instructionsError) errors.instructions = instructionsError;
  
  const prepTimeError = validation.number(data.prepTimeMinutes, 'Prep time');
  if (prepTimeError) errors.prepTimeMinutes = prepTimeError;
  
  const cookTimeError = validation.number(data.cookTimeMinutes, 'Cook time');
  if (cookTimeError) errors.cookTimeMinutes = cookTimeError;
  
  const servingsError = validation.number(data.servings, 'Servings');
  if (servingsError) errors.servings = servingsError;
  
  return errors;
};
