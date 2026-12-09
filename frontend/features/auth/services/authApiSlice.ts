import { apiSlice } from "@/api/apiSlice";
import { LoginRequest, LoginResponse } from "../auth";
import { router } from "expo-router";
import { setSession } from "./authReducerSlice";
import { storage } from "@/api/storage";

const authReducerSlice = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    signIn: build.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      onQueryStarted: async (_args, api) => {
        try {
          const { data } = await api.queryFulfilled;
          storage.set("user.session", JSON.stringify(data));
          api.dispatch(setSession(data));
          router.navigate("/(admin)");
        } catch (error) {}
      },
    }),
    signOut: build.mutation<{ message: string }, null>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
      onQueryStarted: async (_args, api) => {
        try {
          await api.queryFulfilled;
        } catch (error) {
        } finally {
        }
      },
    }),
    refreshToken: build.mutation<LoginResponse, null>({
      query: () => "/auth/refresh",
      onQueryStarted: async (_args, api) => {
        try {
          const { data } = await api.queryFulfilled;
          storage.set("user.session", JSON.stringify(data));
          api.dispatch(setSession(data));
        } catch (error) {}
      },
    }),
    me: build.query<{ id: string; username: string }, null>({
      query: () => "/auth/me",
    }),
  }),
});

export const {
  useSignInMutation,
  useSignOutMutation,
  useRefreshTokenMutation,
  useMeQuery,
} = authReducerSlice;
