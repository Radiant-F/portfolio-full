import {
  clearSession,
  setSession,
} from "@/features/auth/services/authReducerSlice";
import type { LoginResponse } from "@/features/auth/auth";
import { RootState } from "@/redux/store";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { Platform } from "react-native";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.EXPO_PUBLIC_API_URL_DEV,
  credentials: Platform.OS === "web" ? "include" : "omit",
  prepareHeaders: (headers, api) => {
    const accessToken = (api.getState() as RootState).auth.accessToken;

    if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extra) => {
  let result = await baseQuery(args, api, extra);

  if (result.error && result.error.status === 401) {
    const refreshToken = (api.getState() as RootState).auth.refreshToken;
    const refreshResult = await baseQuery(
      { url: "/auth/refresh", body: { refreshToken }, method: "POST" },
      api,
      extra,
    );
    if (refreshResult.data) {
      api.dispatch(setSession(refreshResult.data as LoginResponse));
      result = await baseQuery(args, api, extra);
    } else api.dispatch(clearSession());
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
  tagTypes: ["About", "Contacts", "Skills", "Experiences", "Tags", "Works"],
});
