import { useState, useEffect } from "react";
import type { ChangeEvent, FormEvent } from "react";
import axios from "axios";
import apiUrl from "../apiUrl";
import { Link as Anchor, useNavigate } from "react-router-dom";

interface FormDataState {
  name: string;
  lastName: string;
  country: string;
  photo: string;
  mail: string;
  password: string;
}

interface CountryApiItem {
  name: { common: string };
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
  const [countries, setCountries] = useState<string[]>([]);
  const [loadingCountries, setLoadingCountries] = useState(true);
  const [countriesError, setCountriesError] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const sortedCountries = countries.slice().sort();

  useEffect(() => {
    const controller = new AbortController();
    axios
      .get<CountryApiItem[]>("https://restcountries.com/v3.1/all?fields=name", {
        signal: controller.signal,
      })
      .then(({ data }) => {
        setCountries(data.map((country) => country.name.common).sort());
        setCountriesError("");
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setCountriesError(
            "We could not load the country list. You can type your country below."
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingCountries(false);
      });
    return () => controller.abort();
  }, []);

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
      lastName: "Last Name",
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
        state: { message: "User registered. You can sign in now." },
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
    <div className="flex flex-grow justify-center items-center bg-signup">
      <form
        onSubmit={handleSignUp}
        className="w-full text-center max-w-md p-6 my-16 bg-slate-900/75 backdrop-blur-sm rounded-lg shadow-md"
      >
        <h1 className="text-4xl text-white font-extrabold text-center mb-4">
          Sign Up!
        </h1>
        {error && (
          <p
            role="alert"
            className="mb-4 rounded bg-red-100 p-3 text-left font-semibold text-red-900"
          >
            {error}
          </p>
        )}
        <div className="mb-4">
          <label htmlFor="name" className="block text-white font-bold mb-2">
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            autoComplete="given-name"
            value={formData.name}
            onChange={handleInputChange}
            className="mb-2 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
            placeholder="Name"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="lastName" className="block text-white font-bold mb-2">
            Last Name
          </label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            autoComplete="family-name"
            value={formData.lastName}
            onChange={handleInputChange}
            className="mb-2 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
            placeholder="Last Name"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="country" className="block text-white font-bold mb-2">
            Country
          </label>
          {countriesError ? (
            <>
              <input
                type="text"
                name="country"
                id="country"
                autoComplete="country-name"
                value={formData.country}
                onChange={handleInputChange}
                className="mb-2 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                placeholder="Type your country"
              />
              <p className="text-sm font-semibold text-white">
                {countriesError}
              </p>
            </>
          ) : (
            <select
              name="country"
              id="country"
              autoComplete="country-name"
              value={formData.country}
              onChange={handleInputChange}
              disabled={loadingCountries}
              className="text-center bg-white text-gray-900 mb-2 px-4 py-2 w-full border rounded focus:outline-none focus:ring-2 focus:ring-blue-700 disabled:opacity-70"
            >
              <option value="">
                {loadingCountries
                  ? "Loading countries…"
                  : "-- Select a country --"}
              </option>
              {sortedCountries.map((country) => (
                <option key={`opt-country-${country}`} value={country}>
                  {country}
                </option>
              ))}
            </select>
          )}
        </div>
        <div className="mb-4">
          <label htmlFor="photo" className="block text-white font-bold mb-2">
            Photo URL
          </label>
          <input
            type="url"
            name="photo"
            id="photo"
            value={formData.photo}
            onChange={handleInputChange}
            className="mb-2 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
            placeholder="Photo URL"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="mail" className="block text-white font-bold mb-2">
            Mail
          </label>
          <input
            type="email"
            name="mail"
            id="mail"
            autoComplete="email"
            value={formData.mail}
            onChange={handleInputChange}
            className="mb-2 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
            placeholder="Mail"
          />
        </div>
        <div className="mb-4">
          <label htmlFor="password" className="block text-white font-bold mb-2">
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
            className="mb-2 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
            placeholder="Password (8 to 40 characters)"
          />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="mb-2 px-4 py-2 w-full bg-blue-700 text-white font-bold rounded hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-70"
        >
          {submitting ? "Creating account…" : "Sign Up"}
        </button>
        <p className="mt-2 text-white text-center">
          Already have an account?{" "}
          <Anchor
            className="text-white font-bold border p-1 rounded hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            to="/signin"
          >
            Sign in
          </Anchor>
        </p>
      </form>
    </div>
  );
}
