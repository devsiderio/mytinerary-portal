import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apiUrl from "../../apiUrl";
import type {
  ApiResponse,
  AuthSession,
  SigninPayload,
  SigninResult,
} from "../../types/api";

const fallbackMessage = "We could not complete the request. Please try again.";

function getErrorMessages(error: unknown): string[] {
  if (!axios.isAxiosError(error)) {
    return [fallbackMessage];
  }
  const data = error.response?.data as
    | { messages?: unknown; message?: unknown }
    | undefined;
  if (Array.isArray(data?.messages) && data.messages.length > 0) {
    return data.messages.map(String);
  }
  if (typeof data?.message === "string") {
    return [data.message];
  }
  return [fallbackMessage];
}

const signin = createAsyncThunk<
  SigninResult,
  { data: { mail: string; password: string } }
>("signin", async (obj) => {
  try {
    const data = await axios.post<ApiResponse<SigninPayload>>(
      apiUrl + "auth/signin",
      obj.data
    );
    localStorage.setItem("token", data.data.response.token);
    return {
      user: data.data.response.user,
      token: data.data.response.token,
      messages: [],
    };
  } catch (error) {
    return {
      user: null,
      token: "",
      messages: getErrorMessages(error),
    };
  }
});

const signin_token = createAsyncThunk<AuthSession, void>(
  "signin_token",
  async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      return { user: null, token: "" };
    }
    try {
      const authorization = { headers: { Authorization: `Bearer ${token}` } };
      const data = await axios.post<ApiResponse<SigninPayload>>(
        apiUrl + "auth/token",
        null,
        authorization
      );
      localStorage.setItem("token", data.data.response.token);
      return {
        user: data.data.response.user,
        token: data.data.response.token,
      };
    } catch {
      localStorage.removeItem("token");
      return { user: null, token: "" };
    }
  }
);

const signout = createAsyncThunk<AuthSession, void>("signout", async () => {
  const token = localStorage.getItem("token");
  try {
    if (token) {
      const authorization = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(apiUrl + "auth/signout", null, authorization);
    }
  } catch {
    // Aunque falle en el servidor, cerramos la sesión local.
  } finally {
    localStorage.removeItem("token");
  }
  return { user: null, token: "" };
});

const user_actions = {
  signin,
  signin_token,
  signout,
};
export default user_actions;
