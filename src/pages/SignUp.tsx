import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";
import apiUrl from "../apiUrl";
import { Link as Anchor, useNavigate } from "react-router-dom";
import { COUNTRIES } from "../data/countries";

interface FormDataState {
  name: string;
  lastName: string;
  country: string;
  photo: string;
  mail: string;
  password: string;
}

const initialFormData: FormDataState = {
  name: "",
  lastName: "",
  country: "",
  photo: "",
  mail: "",
  password: "",
};

export default function SignUp() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormDataState>(initialFormData);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleInputChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const field = event.target.name as keyof FormDataState;
    const value = event.target.value;
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  async function handleSignUp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const requiredFields: Record<keyof FormDataState, string> = {
      name: "Name",
      lastName: "Last name",
      country: "Country",
      photo: "Photo",
      mail: "Mail",
      password: "Password",
    };
    const errorMessages: string[] = [];

    for (const field of Object.keys(requiredFields) as Array<
      keyof FormDataState
    >) {
      if (!formData[field].trim()) {
        errorMessages.push(`${requiredFields[field]} is required.`);
      }
    }
    if (
      formData.password.trim() &&
      (formData.password.length < 8 || formData.password.length > 40)
    ) {
      errorMessages.push("Password must be between 8 and 40 characters.");
    }
    if (errorMessages.length > 0) {
      setError(errorMessages.join(" "));
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(apiUrl + "auth/signup", formData);
      navigate("/signin", {
        state: { message: "Account created. You can sign in now." },
      });
    } catch (err) {
      const data = axios.isAxiosError(err)
        ? (err.response?.data as
            | { messages?: unknown; message?: unknown }
            | undefined)
        : undefined;
      const messages = Array.isArray(data?.messages)
        ? data.messages.map(String)
        : typeof data?.message === "string"
          ? [data.message]
          : [];
      setError(
        messages.length
          ? messages.join(" ")
          : "We could not create your account. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-lg">
        <div className="mb-6 text-center">
          <p className="eyebrow">Join MyTinerary</p>
          <h1 className="mt-1 text-3xl font-semibold text-ink sm:text-4xl">
            Create your account
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Share the places you know and plan your next trip.
          </p>
        </div>

        <form onSubmit={handleSignUp} noValidate className="card p-6 sm:p-8">
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-md border border-danger/20 bg-danger-soft p-3 text-sm font-medium text-danger"
            >
              {error}
            </p>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">
                Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                autoComplete="given-name"
                value={formData.name}
                onChange={handleInputChange}
                className="field-input"
                placeholder="Ana"
                required
              />
            </div>
            <div>
              <label htmlFor="lastName" className="field-label">
                Last name
              </label>
              <input
                type="text"
                name="lastName"
                id="lastName"
                autoComplete="family-name"
                value={formData.lastName}
                onChange={handleInputChange}
                className="field-input"
                placeholder="Pérez"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="country" className="field-label">
                Country
              </label>
              <select
                name="country"
                id="country"
                autoComplete="country-name"
                value={formData.country}
                onChange={handleInputChange}
                className="field-input"
                required
              >
                <option value="">Select your country</option>
                {COUNTRIES.map((country) => (
                  <option key={`opt-country-${country}`} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="photo" className="field-label">
                Photo URL
              </label>
              <input
                type="url"
                name="photo"
                id="photo"
                value={formData.photo}
                onChange={handleInputChange}
                className="field-input"
                placeholder="https://example.com/photo.jpg"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="mail" className="field-label">
                Mail
              </label>
              <input
                type="email"
                name="mail"
                id="mail"
                autoComplete="email"
                value={formData.mail}
                onChange={handleInputChange}
                className="field-input"
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="password" className="field-label">
                Password
              </label>
              <input
                type="password"
                name="password"
                id="password"
                autoComplete="new-password"
                minLength={8}
                maxLength={40}
                value={formData.password}
                onChange={handleInputChange}
                className="field-input"
                placeholder="8 to 40 characters"
                aria-describedby="password-hint"
                required
              />
              <p id="password-hint" className="mt-1.5 text-xs text-ink-muted">
                Use between 8 and 40 characters.
              </p>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="btn btn-primary mt-6 w-full"
          >
            {submitting ? "Creating account…" : "Create account"}
          </button>

          <p className="mt-6 text-center text-sm text-ink-muted">
            Already have an account?{" "}
            <Anchor
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
              to="/signin"
            >
              Sign in
            </Anchor>
          </p>
        </form>
      </div>
    </div>
  );
}
