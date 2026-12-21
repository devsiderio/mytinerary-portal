// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import axios from "axios";
import SignUp from "./SignUp";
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
  vi.mocked(axios.get).mockReset();
  vi.mocked(axios.post).mockReset();
  vi.mocked(axios.get).mockResolvedValue({
    data: [{ name: { common: "Argentina" } }, { name: { common: "Brasil" } }],
  });
});

afterEach(cleanup);

function renderSignUp() {
  return renderWithProviders(
    <Routes>
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
    </Routes>,
    { route: "/signup" }
  );
}

async function fillSignUpForm() {
  await waitFor(() => {
    expect(screen.getByRole("option", { name: "Argentina" })).toBeInTheDocument();
  });
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Last Name"), {
    target: { value: "Pérez" },
  });
  fireEvent.change(screen.getByLabelText("Country"), {
    target: { value: "Argentina" },
  });
  fireEvent.change(screen.getByLabelText("Photo URL"), {
    target: { value: "https://example.com/foto.png" },
  });
  fireEvent.change(screen.getByLabelText("Mail"), {
    target: { value: "ana@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "12345678" },
  });
}

describe("SignUp", () => {
  it("valida los campos obligatorios sin llamar a la API", async () => {
    renderSignUp();
    fireEvent.click(screen.getByRole("button", { name: "Sign Up" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Name is required.");
    expect(alert).toHaveTextContent("Password is required.");
    expect(axios.post).not.toHaveBeenCalled();
  });

  it("envía el registro y navega a Sign In con mensaje de éxito", async () => {
    vi.mocked(axios.post).mockResolvedValue({
      data: { success: true, message: "ok", response: "id" },
    });
    renderSignUp();
    await fillSignUpForm();
    fireEvent.click(screen.getByRole("button", { name: "Sign Up" }));

    expect(await screen.findByText("Sign In!")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "User registered. You can sign in now."
    );
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringContaining("auth/signup"),
      expect.objectContaining({ mail: "ana@example.com", country: "Argentina" })
    );
  });

  it("muestra un campo de texto para el país si falla la lista externa", async () => {
    vi.mocked(axios.get).mockRejectedValue(new Error("sin red"));
    renderSignUp();

    expect(
      await screen.findByText(/We could not load the country list/)
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Country").tagName).toBe("INPUT");
  });
});
