import { createReducer } from "@reduxjs/toolkit";
import user_actions from "../actions/users";
import type { User } from "../../types/api";
const { signin, signin_token, signout } = user_actions;

export interface UserState {
  user: User | null;
  token: string;
  isAuthenticated: boolean;
}

const initial_state: UserState = {
  user: null,
  token: "",
  isAuthenticated: false,
};

const user_reducer = createReducer(initial_state, (builder) =>
  builder
    .addCase(signin.fulfilled, (state, action) => ({
      ...state,
      user: action.payload.user,
      token: action.payload.token,
      isAuthenticated: Boolean(action.payload.token),
    }))
    .addCase(signin_token.fulfilled, (state, action) => ({
      ...state,
      user: action.payload.user,
      token: action.payload.token,
      isAuthenticated: Boolean(action.payload.token),
    }))
    .addCase(signout.fulfilled, (state, action) => ({
      ...state,
      user: action.payload.user,
      token: action.payload.token,
      isAuthenticated: false,
    }))
);

export default user_reducer;
