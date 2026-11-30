import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import cookies from "js-cookie";
import { API_BASE_URL, COOKIE_AUTH_TOKEN_KEY } from "@/lib/constants";

export interface Workspace {
  id: string;
  type: "personal" | "organization";
  name: string;
  description?: string | null;
  role: string;
}

interface WorkspaceResponse {
  statusCode: string;
  message: string;
  data: Workspace[];
}

export const WorkspaceQueries = createApi({
  reducerPath: "workspaceApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/organization`,
    prepareHeaders: (headers) => {
      const token = cookies.get(COOKIE_AUTH_TOKEN_KEY);
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getWorkspaces: builder.query<WorkspaceResponse, string>({
      query: () => ({ url: "/workspaces", method: "GET" }),
    }),
  }),
});

export const { useGetWorkspacesQuery } = WorkspaceQueries;
