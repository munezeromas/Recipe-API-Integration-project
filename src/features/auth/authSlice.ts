import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@/types/user.types';
import { storage } from '@/utils/storage';
import { isAdmin } from '@/utils/helpers';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const user = storage.getUser();
const token = storage.getToken();

const initialState: AuthState = {
  user: user,
  token: token,
  isAuthenticated: !!token && !!user,
  isAdmin: user ? isAdmin(user) : false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string; refreshToken: string }>
    ) => {
      const { user, token, refreshToken } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.isAdmin = isAdmin(user);
      
      storage.setToken(token);
      storage.setRefreshToken(refreshToken);
      storage.setUser(user);
    },
    
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isAdmin = false;
      
      storage.removeToken();
      storage.removeRefreshToken();
      storage.removeUser();
    },
    
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        storage.setUser(state.user);
      }
    },
  },
});

export const { setCredentials, logout, updateUser } = authSlice.actions;
export default authSlice.reducer;
