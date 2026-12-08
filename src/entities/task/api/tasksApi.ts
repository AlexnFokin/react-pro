import { createApi, fetchBaseQuery } from
    '@reduxjs/toolkit/query/react';
import type { Task } from '../model/types/task';

const baseUrl = import.meta.env.VITE_API_BASE_URL;
if (!baseUrl) throw new Error("VITE_API_BASE_URL is not defined");

export const tasksApi = createApi({
    reducerPath: 'tasksApi',
    baseQuery: fetchBaseQuery({
        baseUrl,
    }),
    tagTypes: ['Tasks'],
    endpoints: (build) => ({
        getTasks: build.query<Task[], void>({
            query: () => 'todos',
            transformResponse: (response: Task[]) => response,
        }),
    }),
});

export const { useGetTasksQuery } = tasksApi;