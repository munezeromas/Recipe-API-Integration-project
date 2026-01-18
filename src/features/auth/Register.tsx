import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock } from 'lucide-react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';
import { validateRegisterForm } from '@/utils/validation';
import { storage } from '@/utils/storage';
import { generateId } from '@/utils/helpers';
import { ACTIVITY_TYPES } from '@/utils/constants';
import { useAppDispatch } from '@/app/hooks';
import { setCredentials } from './authSlice';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const [errors, setErrors] = useState<any>({});
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validationErrors = validateRegisterForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      const avatarUrl = 'https://ui-avatars.com/api/?name=' + formData.firstName + '+' + formData.lastName + '&background=15803d&color=fff';
      const newUser = {
        id: generateId(),
        ...formData,
        role: 'user',
        image: avatarUrl,
        gender: 'male',
      };

      storage.addRegisteredUser(newUser);
      
      const fakeToken = btoa(JSON.stringify({ id: newUser.id, username: newUser.username }));
      
      dispatch(setCredentials({
        user: newUser,
        token: fakeToken,
        refreshToken: fakeToken,
      }));

      storage.addActivity({
        type: ACTIVITY_TYPES.USER_REGISTER,
        user: formData.username,
        description: formData.firstName + ' ' + formData.lastName + ' registered',
      });

      toast.success('Registration successful! Welcome to MAS\'S RECIPES!');
      navigate('/');
    } catch (error) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center mb-8">Create Account</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              error={errors.firstName}
              placeholder="First name"
            />
            <Input
              label="Last Name"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              error={errors.lastName}
              placeholder="Last name"
            />
          </div>
          
          <Input
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            error={errors.username}
            icon={<User size={20} className="text-gray-400" />}
            placeholder="Choose a username"
          />
          
          <Input
            label="Email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            icon={<Mail size={20} className="text-gray-400" />}
            placeholder="your@email.com"
          />
          
          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            icon={<Lock size={20} className="text-gray-400" />}
            placeholder="Create a password"
          />
          
          <Button type="submit" isLoading={isLoading} className="w-full mt-6">
            Create Account
          </Button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
