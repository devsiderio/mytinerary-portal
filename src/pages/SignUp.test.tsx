// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, screen } from "@testing-library/react";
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

function fillSignUpForm() {
  fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ana" } });
  fireEvent.change(screen.getByLabelText("Last name"), {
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
  it("usa la lista local de países sin pedir red", () => {
    renderSignUp();
    const select = screen.getByLabelText("Country");
    expect(select.tagName).toBe("SELECT");
    expect(screen.getAllByRole("option").length).toBeGreaterThan(190);
    expect(axios.get).not.toHaveBeenCalled();
  });

  it("valida los campos obligatorios sin llamar a la API", async () => {
    renderSignUp();
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Name is required.");
    expect(alert).toHaveTextContent("Password is required.");
    expect(axios.post).not.toHaveBeenCalled();
  });

  it("envía el registro y navega a Sign in con mensaje de éxito", async () => {
    vi.mocked(axios.post).mockResolvedValue({
      data: { success: true, message: "ok", response: "id" },
    });
    renderSignUp();
    fillSignUpForm();
    fireEvent.click(screen.getByRole("button", { name: "Create account" }));

    expect(
      await screen.findByRole("heading", { name: "Sign in" })
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Account created. You can sign in now."
    );
    expect(axios.post).toHaveBeenCalledWith(
      expect.stringContaining("auth/signup"),
      expect.objectContaining({ mail: "ana@example.com", country: "Argentina" })
    );
  });
});
