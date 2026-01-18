import { apiSlice } from '@/app/apiSlice';
import { User, UsersResponse } from '@/types/user.types';
import { PaginationParams, SearchParams } from '@/types/api.types';

interface UserQueryParams extends PaginationParams, SearchParams {}

export const usersApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get all users
    getUsers: builder.query<UsersResponse, UserQueryParams>({
      query: ({ limit = 30, skip = 0, q }) => {
        const params = new URLSearchParams();
        params.append('limit', limit.toString());
        params.append('skip', skip.toString());
        
        let url = '/users';
        
        if (q) {
          url = `/users/search?q=${q}&${params.toString()}`;
        } else {
          url = `/users?${params.toString()}`;
        }
        
        return url;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.users.map(({ id }) => ({
                type: 'User' as const,
                id,
              })),
              { type: 'Users', id: 'LIST' },
            ]
          : [{ type: 'Users', id: 'LIST' }],
    }),

    // Get single user by ID
    getUserById: builder.query<User, number>({
      query: (id) => `/users/${id}`,
      providesTags: (result, error, id) => [{ type: 'User', id }],
    }),

    // Search users
    searchUsers: builder.query<UsersResponse, string>({
      query: (searchTerm) => `/users/search?q=${searchTerm}`,
      providesTags: [{ type: 'Users', id: 'SEARCH' }],
    }),

    // Filter users
    filterUsers: builder.query<UsersResponse, { key: string; value: string }>({
      query: ({ key, value }) => `/users/filter?key=${key}&value=${value}`,
      providesTags: [{ type: 'Users', id: 'FILTER' }],
    }),

    // Add user (admin only)
    addUser: builder.mutation<User, Partial<User>>({
      query: (user) => ({
        url: '/users/add',
        method: 'POST',
        body: user,
      }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),

    // Update user (admin only)
    updateUser: builder.mutation<User, { id: number; data: Partial<User> }>({
      query: ({ id, data }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'User', id },
        { type: 'Users', id: 'LIST' },
      ],
    }),

    // Delete user (admin only)
    deleteUser: builder.mutation<{ isDeleted: boolean; deletedOn: string }, number>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'User', id },
        { type: 'Users', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetUsersQuery,
  useGetUserByIdQuery,
  useSearchUsersQuery,
  useFilterUsersQuery,
  useAddUserMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = usersApi;
