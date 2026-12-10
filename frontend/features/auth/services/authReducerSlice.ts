import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthState, LoginResponse } from "../auth";
import { storage } from "@/api/storage";

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  user: {
    id: null,
    username: null,
  },
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSession: (state, { payload }: PayloadAction<LoginResponse>) => {
      state.accessToken = payload.accessToken;
      state.refreshToken = payload.refreshToken;
      state.user = payload.user;
    },
    clearSession: (state) => {
      state.accessToken = null;
      storage.remove("user.session");
    },
  },
});

export const { clearSession, setSession } = authSlice.actions;

export default authSlice.reducer;
