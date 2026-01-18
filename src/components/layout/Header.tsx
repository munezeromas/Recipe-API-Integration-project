import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Settings, LayoutDashboard } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/app/hooks';
import { logout } from '@/features/auth/authSlice';
import { toast } from 'sonner';
import { ROUTES } from '@/utils/constants';
import { storage } from '@/utils/storage';
import { ACTIVITY_TYPES } from '@/utils/constants';
import { Logo } from '@/components/common/Logo';

export const Header: React.FC = () => {
  const { user, isAuthenticated, isAdmin } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    storage.addActivity({
      type: ACTIVITY_TYPES.USER_LOGOUT,
      user: user?.username,
      description: `${user?.firstName} ${user?.lastName} logged out`,
    });
    dispatch(logout());
    toast.success('Logged out successfully');
    navigate(ROUTES.HOME);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to={ROUTES.HOME} className="flex items-center gap-2 group">
            <Logo size={40} className="group-hover:opacity-80 transition-opacity" />
            <span className="text-2xl font-bold text-gray-900">MAS'S RECIPES</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to={ROUTES.HOME}
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              to={ROUTES.RECIPES}
              className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
            >
              Recipes
            </Link>
            {isAuthenticated && (
              <Link
                to={ROUTES.DASHBOARD}
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                Dashboard
              </Link>
            )}
            {isAdmin && (
              <Link
                to={ROUTES.ADMIN}
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium flex items-center gap-1"
              >
                <LayoutDashboard size={18} />
                Admin
              </Link>
            )}
          </nav>

          {/* User Section */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
                >
                  <img
                    src={user.image || `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=22c55e&color=fff`}
                    alt={`${user.firstName} ${user.lastName}`}
                    className="w-8 h-8 rounded-full object-cover border-2 border-primary-600"
                  />
                  <span className="font-medium text-gray-700">
                    {user.firstName} {user.lastName}
                  </span>
                </button>

                {/* Dropdown */}
                {showDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowDropdown(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-20">
                      <Link
                        to={ROUTES.PROFILE}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <User size={18} />
                        Profile
                      </Link>
                      <Link
                        to={ROUTES.DASHBOARD}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors"
                        onClick={() => setShowDropdown(false)}
                      >
                        <Settings size={18} />
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 hover:bg-gray-100 transition-colors w-full text-left text-red-600"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to={ROUTES.LOGIN}
                  className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium transition-colors"
                >
                  Login
                </Link>
                <Link
                  to={ROUTES.REGISTER}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
