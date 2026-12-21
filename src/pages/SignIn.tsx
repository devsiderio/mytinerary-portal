import { useRef, useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  Link as Anchor,
  useNavigate,
  useLocation,
} from "react-router-dom";
import user_actions from "../store/actions/users";
import { useAppDispatch } from "../store/hooks";
const { signin } = user_actions;

interface SignInLocationState {
  message?: string;
}

export default function SignIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const mail_signin = useRef<HTMLInputElement>(null);
  const password_signin = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();
  const locationState = location.state as SignInLocationState | null;
  const message = locationState?.message ?? "";
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/");
    }
  }, [navigate]);

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const emailValue = (mail_signin.current?.value ?? "").trim();
    const passwordValue = password_signin.current?.value ?? "";

    if (!emailValue || !passwordValue) {
      setError("Please fill in both email and password fields.");
      return;
    }

    setSubmitting(true);
    try {
      const payload = await dispatch(
        signin({ data: { mail: emailValue, password: passwordValue } })
      ).unwrap();
      if (payload.token) {
        navigate("/");
      } else {
        setError(
          payload.messages.length
            ? payload.messages.join(" ")
            : "We could not sign you in. Please try again."
        );
      }
    } catch {
      setError("We could not sign you in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-grow justify-center items-center bg-signin">
      <form
        onSubmit={handleSignIn}
        className="w-full text-center max-w-md p-6 my-16 bg-slate-900/75 backdrop-blur-sm rounded-lg shadow-md"
      >
        <h1 className="text-4xl text-white font-extrabold text-center mb-4">
          Sign In!
        </h1>
        {message && (
          <p
            role="status"
            className="mb-4 rounded bg-green-100 p-3 text-left font-semibold text-green-900"
          >
            {message}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mb-4 rounded bg-red-100 p-3 text-left font-semibold text-red-900"
          >
            {error}
          </p>
        )}
        <label htmlFor="mail_signin" className="sr-only">
          Mail
        </label>
        <input
          ref={mail_signin}
          type="email"
          autoComplete="email"
          className="mb-4 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
          name="mail_signin"
          id="mail_signin"
          defaultValue=""
          placeholder="Mail"
          required
        />
        <label htmlFor="password_signin" className="sr-only">
          Password
        </label>
        <input
          ref={password_signin}
          type="password"
          autoComplete="current-password"
          className="mb-4 px-4 py-2 w-full border rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
          name="password_signin"
          id="password_signin"
          defaultValue=""
          placeholder="Password"
          required
        />
        <button
          type="submit"
          disabled={submitting}
          className="mb-4 px-4 py-2 w-full bg-blue-700 text-white font-bold rounded hover:bg-blue-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-70"
        >
          {submitting ? "Signing in…" : "Sign In"}
        </button>
        <p className="text-white">
          Don&apos;t you have an account?{" "}
          <Anchor
            className="text-white font-bold border p-1 rounded hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            to="/signup"
          >
            Sign up
          </Anchor>
        </p>
      </form>
    </div>
  );
}
