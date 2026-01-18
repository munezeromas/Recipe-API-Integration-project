import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useLoginMutation } from './authApi';
import { useAppDispatch } from '@/app/hooks';
import { setCredentials } from './authSlice';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { validateLoginForm } from '@/utils/validation';
import { storage } from '@/utils/storage';
import { ACTIVITY_TYPES } from '@/utils/constants';
import { isAdmin } from '@/utils/helpers';

const Login: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<any>({});
  
  const [login, { isLoading }] = useLoginMutation();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname || '/';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateLoginForm(username, password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const result = await login({ username, password }).unwrap();
      
      const userData = {
        ...result,
        role: isAdmin(result) ? 'admin' : 'user',
      };
      
      dispatch(setCredentials({
        user: userData,
        token: result.token,
        refreshToken: result.refreshToken,
      }));
      
      storage.addActivity({
        type: ACTIVITY_TYPES.USER_LOGIN,
        user: username,
        description: `${result.firstName} ${result.lastName} logged in`,
      });
      
      toast.success(`Welcome back, ${result.firstName}!`);
      navigate(from, { replace: true });
    } catch (error: any) {
      toast.error(error.data?.message || 'Login failed. Please check your credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Welcome Back</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            error={errors.username}
            icon={<Mail size={20} className="text-gray-400" />}
            placeholder="Enter your username"
          />
          
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            icon={<Lock size={20} className="text-gray-400" />}
            placeholder="Enter your password"
          />
          
          <Button type="submit" isLoading={isLoading} className="w-full">
            Sign In
          </Button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
        
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800 font-medium mb-2">Demo Credentials:</p>
          <p className="text-sm text-blue-700">Admin: emilys / emilyspass</p>
          <p className="text-sm text-blue-700">User: michaelw / michaelwpass</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
