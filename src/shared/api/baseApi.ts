import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseUrl = import.meta.env.VITE_API_BASE_URL;
if (!baseUrl) throw new Error("VITE_API_BASE_URL is not defined");

export const baseApi = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl }),
    tagTypes: ["Tasks"],
    endpoints: () => ({}),
});
