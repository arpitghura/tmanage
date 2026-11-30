import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import cookies from 'js-cookie';
import { API_BASE_URL, COOKIE_AUTH_TOKEN_KEY } from '../../lib/constants';
import type { AllTaskByUserType } from '../../features/Dashboard/Dashboard';


export const UserQueries = createApi({
  reducerPath: 'userDataApi',
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/users`,
    prepareHeaders: (headers) => {
      const token = cookies.get(COOKIE_AUTH_TOKEN_KEY);
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      console.log(headers);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getUserData: builder.query<{
      statusCode: string;
      data: { userId: string; email: string; role: string; first_name: string; last_name: string };
    }, string>({
      query: (userId) => ({
        url: `/${userId}`,
        method: 'GET',
      }),
    }),
    updateUserData: builder.mutation<{ statusCode: string }, { userId: string; data: Record<string, unknown> }>({
      query: ({userId, data}) => ({
        url: `/${userId}`,
        method: 'PUT',
        body: data,
      }),
    }),
    getAllUserTasks: builder.query<{ statusCode: string; data: { tasks: AllTaskByUserType[]; totalPages: number } }, { userId: string; limit: number; offset: number }>({
      query: ({ userId, limit, offset }) => ({
        url: `/${userId}/tasks`,
        method: 'GET',
        params: { limit, offset },
      }),
    }),
  }),
});

export const {
  useGetUserDataQuery,
  useUpdateUserDataMutation,
  useGetAllUserTasksQuery,
} = UserQueries;
