// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import axios from "axios";
import SignIn from "./SignIn";
import { renderWithProviders } from "../test-utils";

vi.mock("axios", () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    isAxiosError: (error: unknown) =>
      Boolean((error as { isAxiosError?: boolean } | null)?.isAxiosError),
  },
}));

beforeEach(() => {
  localStorage.clear();
  vi.mocked(axios.post).mockReset();
});

afterEach(cleanup);

function renderSignIn() {
  return renderWithProviders(
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route path="/" element={<p>Home destination</p>} />
    </Routes>,
    { route: "/signin" }
  );
}

describe("SignIn", () => {
  it("muestra un error si faltan campos y no llama a la API", async () => {
    const { container } = renderSignIn();
    const form = container.querySelector("form");
    expect(form).not.toBeNull();
    fireEvent.submit(form!);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Please fill in both email and password fields."
    );
    expect(axios.post).not.toHaveBeenCalled();
  });

  it("envía las credenciales, guarda el token y navega al inicio", async () => {
    vi.mocked(axios.post).mockResolvedValue({
      data: {
        success: true,
        message: "ok",
        response: {
          token: "token-de-prueba",
          user: { name: "Ana", mail: "ana@example.com" },
        },
      },
    });

    renderSignIn();
    fireEvent.change(screen.getByLabelText("Mail"), {
      target: { value: "ana@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "12345678" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    expect(await screen.findByText("Home destination")).toBeInTheDocument();
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringContaining("auth/signin"),
      { mail: "ana@example.com", password: "12345678" }
    );
    expect(localStorage.getItem("token")).toBe("token-de-prueba");
  });

  it("muestra el mensaje de error que devuelve el servidor", async () => {
    vi.mocked(axios.post).mockRejectedValue({
      isAxiosError: true,
      response: { data: { message: "Invalid credentials" } },
    });

    renderSignIn();
    fireEvent.change(screen.getByLabelText("Mail"), {
      target: { value: "ana@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Password"), {
      target: { value: "incorrecta" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Sign in" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Invalid credentials");
    });
  });
});
