import { describe, expect, it } from "vitest";
import user_reducer from "./users";
import user_actions from "../actions/users";
const { signin, signin_token, signout } = user_actions;

const initial = user_reducer(undefined, { type: "@@INIT" });

describe("usuarios reducer", () => {
  it("arranca sin sesión", () => {
    expect(initial.isAuthenticated).toBe(false);
    expect(initial.token).toBe("");
  });

  it("inicia sesión al recibir un token en signin", () => {
    const state = user_reducer(
      initial,
      signin.fulfilled({
        user: { name: "Ana" },
        token: "token-123",
        messages: [],
      }, "req-1", { data: { mail: "ana@example.com", password: "12345678" } })
    );
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe("token-123");
    expect(state.user?.name).toBe("Ana");
  });

  it("no marca sesión iniciada si signin devuelve token vacío", () => {
    const state = user_reducer(
      initial,
      signin.fulfilled({
        user: null,
        token: "",
        messages: ["Invalid credentials"],
      }, "req-2", { data: { mail: "ana@example.com", password: "12345678" } })
    );
    expect(state.isAuthenticated).toBe(false);
  });

  it("restaura la sesión al validar un token guardado", () => {
    const state = user_reducer(
      initial,
      signin_token.fulfilled({
        user: { name: "Ana" },
        token: "token-nuevo",
      }, "req-3", undefined)
    );
    expect(state.isAuthenticated).toBe(true);
    expect(state.token).toBe("token-nuevo");
  });

  it("no restaura sesión si el token guardado falla", () => {
    const state = user_reducer(
      initial,
      signin_token.fulfilled({ user: null, token: "" }, "req-4", undefined)
    );
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBe("");
  });

  it("cierra sesión y limpia usuario y token", () => {
    const logged = user_reducer(
      initial,
      signin.fulfilled({
        user: { name: "Ana" },
        token: "token-123",
        messages: [],
      }, "req-1", { data: { mail: "ana@example.com", password: "12345678" } })
    );
    const state = user_reducer(
      logged,
      signout.fulfilled({ user: null, token: "" }, "req-5", undefined)
    );
    expect(state.isAuthenticated).toBe(false);
    expect(state.token).toBe("");
    expect(state.user).toBe(null);
  });
});
