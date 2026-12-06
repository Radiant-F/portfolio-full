export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    username: string;
  };
};

export type LoginRequest = {
  username: string;
  passphrase: string;
};

export type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: {
    id: string | null;
    username: string | null;
  };
};
