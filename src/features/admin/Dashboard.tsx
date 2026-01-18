import React, { useState } from 'react';
import { Users, BookOpen, Activity, TrendingUp, Plus, Edit, Trash2 } from 'lucide-react';
import { storage } from '@/utils/storage';
import { useGetRecipesQuery } from '@/features/recipes/recipesApi';
import { useGetUsersQuery } from '@/features/user/userApi';
import { Loader } from '@/components/common/Loader';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { toast } from 'sonner';
import { generateId } from '@/utils/helpers';
import { useAppSelector } from '@/app/hooks';
import { ACTIVITY_TYPES } from '@/utils/constants';

const AdminDashboard: React.FC = () => {
  const { user: currentUser } = useAppSelector((state) => state.auth);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'recipes'>('overview');
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [userFormData, setUserFormData] = useState({
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    password: '',
  });

  const activities = storage.getActivities();
  const registeredUsers = storage.getRegisteredUsers();
  const localRecipes = storage.getLocalRecipes();
  
  const { data: recipesData, isLoading: recipesLoading } = useGetRecipesQuery({ limit: 100, skip: 0 });
  const { data: usersData, isLoading: usersLoading } = useGetUsersQuery({ limit: 100, skip: 0 });

  if (recipesLoading || usersLoading) return <Loader fullScreen />;

  const totalRecipes = (recipesData?.total || 0) + localRecipes.length;
  const totalApiUsers = usersData?.total || 0;
  const totalLocalUsers = registeredUsers.length;
  const totalUsers = totalApiUsers + totalLocalUsers;
  const allRecipes = [...(recipesData?.recipes || []), ...localRecipes];

  const handleDeleteUser = (userId: number, username: string) => {
    toast.promise(
      new Promise((resolve) => {
        storage.deleteRegisteredUser(userId);
        storage.addActivity({
          type: ACTIVITY_TYPES.USER_DELETE,
          user: currentUser?.username,
          description: `Admin deleted user: ${username}`,
        });
        resolve('Success');
      }),
      {
        loading: 'Deleting user...',
        success: `User "${username}" deleted successfully!`,
        error: 'Failed to delete user',
      }
    );
  };

  const handleDeleteRecipe = (recipeId: number, recipeName: string) => {
    toast.promise(
      new Promise((resolve) => {
        storage.deleteLocalRecipe(recipeId);
        storage.addActivity({
          type: ACTIVITY_TYPES.RECIPE_DELETE,
          user: currentUser?.username,
          description: `Admin deleted recipe: ${recipeName}`,
        });
        resolve('Success');
      }),
      {
        loading: 'Deleting recipe...',
        success: `Recipe "${recipeName}" deleted successfully!`,
        error: 'Failed to delete recipe',
      }
    );
  };

  const handleSaveUser = () => {
    if (!userFormData.username || !userFormData.email || !userFormData.firstName) {
      toast.error('Please fill all required fields');
      return;
    }

    toast.promise(
      new Promise((resolve) => {
        if (selectedUser) {
          storage.updateRegisteredUser(selectedUser.id, userFormData);
          storage.addActivity({
            type: ACTIVITY_TYPES.USER_UPDATE,
            user: currentUser?.username,
            description: `Admin updated user: ${userFormData.username}`,
          });
        } else {
          const newUser = {
            id: generateId(),
            ...userFormData,
            role: 'user',
            image: `https://ui-avatars.com/api/?name=${userFormData.firstName}+${userFormData.lastName}&background=15803d&color=fff`,
            gender: 'male',
          };
          storage.addRegisteredUser(newUser);
          storage.addActivity({
            type: ACTIVITY_TYPES.USER_CREATE,
            user: currentUser?.username,
            description: `Admin created user: ${userFormData.username}`,
          });
        }
        setIsUserModalOpen(false);
        setSelectedUser(null);
        setUserFormData({ username: '', email: '', firstName: '', lastName: '', password: '' });
        resolve('Success');
      }),
      {
        loading: selectedUser ? 'Updating user...' : 'Creating user...',
        success: selectedUser ? 'User updated successfully!' : 'User created successfully!',
        error: 'Failed to save user',
      }
    );
  };

  const openUserModal = (user?: any) => {
    if (user) {
      setSelectedUser(user);
      setUserFormData({
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        password: '',
      });
    } else {
      setSelectedUser(null);
      setUserFormData({ username: '', email: '', firstName: '', lastName: '', password: '' });
    }
    setIsUserModalOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'overview'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'users'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Users Management
        </button>
        <button
          onClick={() => setActiveTab('recipes')}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === 'recipes'
              ? 'text-primary-600 border-b-2 border-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Recipes Management
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Users</p>
                  <p className="text-3xl font-bold text-primary-600 mt-2">{totalUsers}</p>
                  <p className="text-xs text-gray-500 mt-1">{totalApiUsers} API + {totalLocalUsers} Local</p>
                </div>
                <Users className="text-primary-600" size={48} />
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Total Recipes</p>
                  <p className="text-3xl font-bold text-green-600 mt-2">{totalRecipes}</p>
                  <p className="text-xs text-gray-500 mt-1">All sources</p>
                </div>
                <BookOpen className="text-green-600" size={48} />
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Activities</p>
                  <p className="text-3xl font-bold text-blue-600 mt-2">{activities.length}</p>
                  <p className="text-xs text-gray-500 mt-1">Logged events</p>
                </div>
                <Activity className="text-blue-600" size={48} />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">Avg Rating</p>
                  <p className="text-3xl font-bold text-yellow-600 mt-2">
                    {allRecipes.length 
                      ? (allRecipes.reduce((sum, r) => sum + (r.rating || 0), 0) / allRecipes.length).toFixed(1)
                      : '0.0'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">All recipes</p>
                </div>
                <TrendingUp className="text-yellow-600" size={48} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-4">Recent Activities</h2>
            {activities.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No activities yet</p>
            ) : (
              <div className="space-y-4">
                {activities.slice(0, 10).map((activity: any) => (
                  <div key={activity.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.description}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="text-sm text-gray-600">
                          Type: <span className="font-medium">{activity.type}</span>
                        </span>
                        <span className="text-sm text-gray-600">
                          User: <span className="font-medium">{activity.user}</span>
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 ml-4">{new Date(activity.timestamp).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Users Management Tab */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Manage Users</h2>
            <Button onClick={() => openUserModal()}>
              <Plus className="mr-2" size={18} />
              Add User
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {registeredUsers.map((user: any) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img src={user.image} alt={user.firstName} className="w-10 h-10 rounded-full mr-3" />
                        <div>
                          <p className="font-medium">{user.firstName} {user.lastName}</p>
                          <p className="text-sm text-gray-500">@{user.username}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {user.role || 'user'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button onClick={() => openUserModal(user)} className="text-primary-600 hover:text-primary-900">
                          <Edit size={18} />
                        </button>
                        <button onClick={() => handleDeleteUser(user.id, user.username)} className="text-red-600 hover:text-red-900">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recipes Management Tab */}
      {activeTab === 'recipes' && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Manage Recipes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Recipe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cuisine</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Difficulty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Source</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {localRecipes.map((recipe: any) => (
                  <tr key={recipe.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img src={recipe.image} alt={recipe.name} className="w-12 h-12 rounded-lg object-cover mr-3" />
                        <div>
                          <p className="font-medium">{recipe.name}</p>
                          <p className="text-sm text-gray-500">{recipe.tags?.slice(0, 2).join(', ')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{recipe.cuisine}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        recipe.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                        recipe.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {recipe.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">★ {recipe.rating || 0}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                        Local
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button onClick={() => handleDeleteRecipe(recipe.id, recipe.name)} className="text-red-600 hover:text-red-900">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User Modal */}
      <Modal
        isOpen={isUserModalOpen}
        onClose={() => {
          setIsUserModalOpen(false);
          setSelectedUser(null);
        }}
        title={selectedUser ? 'Edit User' : 'Create New User'}
      >
        <div className="space-y-4">
          <Input
            label="Username"
            value={userFormData.username}
            onChange={(e) => setUserFormData({ ...userFormData, username: e.target.value })}
            placeholder="username"
          />
          <Input
            label="Email"
            type="email"
            value={userFormData.email}
            onChange={(e) => setUserFormData({ ...userFormData, email: e.target.value })}
            placeholder="email@example.com"
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              value={userFormData.firstName}
              onChange={(e) => setUserFormData({ ...userFormData, firstName: e.target.value })}
              placeholder="First name"
            />
            <Input
              label="Last Name"
              value={userFormData.lastName}
              onChange={(e) => setUserFormData({ ...userFormData, lastName: e.target.value })}
              placeholder="Last name"
            />
          </div>
          {!selectedUser && (
            <Input
              label="Password"
              type="password"
              value={userFormData.password}
              onChange={(e) => setUserFormData({ ...userFormData, password: e.target.value })}
              placeholder="Password"
            />
          )}
          <div className="flex gap-4 pt-4">
            <Button onClick={handleSaveUser} className="flex-1">
              {selectedUser ? 'Update User' : 'Create User'}
            </Button>
            <Button variant="outline" onClick={() => setIsUserModalOpen(false)} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
