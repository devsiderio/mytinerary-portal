import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apiUrl from "../../apiUrl";

function getErrorMessages(error) {
  const data = error.response?.data;
  if (Array.isArray(data?.messages) && data.messages.length) {
    return data.messages;
  }
  if (data?.message) {
    return [data.message];
  }
  return ["We could not complete the request. Please try again."];
}

const signin = createAsyncThunk("signin", async (obj) => {
  try {
    const data = await axios.post(apiUrl + "auth/signin", obj.data);
    localStorage.setItem("token", data.data.response.token);
    return {
      user: data.data.response.user,
      token: data.data.response.token,
      messages: [],
    };
  } catch (error) {
    return {
      user: {},
      token: "",
      messages: getErrorMessages(error),
    };
  }
});

const signin_token = createAsyncThunk("signin_token", async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    return { user: {}, token: "" };
  }
  try {
    const authorization = { headers: { Authorization: `Bearer ${token}` } };
    const data = await axios.post(apiUrl + "auth/token", null, authorization);
    localStorage.setItem("token", data.data.response.token);
    return {
      user: data.data.response.user,
      token: data.data.response.token,
    };
  } catch {
    localStorage.removeItem("token");
    return { user: {}, token: "" };
  }
});

const signout = createAsyncThunk("signout", async () => {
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
  return { user: {}, token: "" };
});

const user_actions = {
  signin,
  signin_token,
  signout,
};
export default user_actions;
