import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";
import cookies from "js-cookie";
import { API_BASE_URL, COOKIE_AUTH_TOKEN_KEY } from "@/lib/constants";

export const TeamQueries = createApi({
  reducerPath: "teamApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/team`,
    prepareHeaders: (headers) => {
      const token = cookies.get(COOKIE_AUTH_TOKEN_KEY);
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Team"],
  endpoints: (builder) => ({
    // getTeam: builder.query<Team[], void>({
    // query: () => ''
    // }),
    createTeam: builder.mutation<{ statusCode: string; message: string }, Record<string, unknown>>({
      query: (body) => ({
        url: "/create",
        method: "POST",
        body,
      }),
    }),
    // updateTeam: builder.mutation<Team, Partial<Team>>({
    // query: body => ({
    //     url: '',
    //     method: 'PATCH',
    //     body
    // })
    // }),
    // deleteTeam: builder.mutation<Team, Partial<Team>>({
    // query: body => ({
    //     url: '',
    //     method: 'DELETE',
    //     body
    // })
    // })
  }),
});
