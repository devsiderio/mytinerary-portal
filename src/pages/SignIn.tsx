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
    <div className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="eyebrow">Welcome back</p>
          <h1 className="mt-1 text-3xl font-semibold text-ink sm:text-4xl">
            Sign in
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Pick up your trip planning where you left it.
          </p>
        </div>

        <form onSubmit={handleSignIn} noValidate className="card p-6 sm:p-8">
          {message && (
            <p
              role="status"
              className="mb-5 rounded-md border border-success/20 bg-success-soft p-3 text-sm font-medium text-success"
            >
              {message}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-md border border-danger/20 bg-danger-soft p-3 text-sm font-medium text-danger"
            >
              {error}
            </p>
          )}

          <div className="mb-5">
            <label htmlFor="mail_signin" className="field-label">
              Mail
            </label>
            <input
              ref={mail_signin}
              type="email"
              autoComplete="email"
              className="field-input"
              name="mail_signin"
              id="mail_signin"
              defaultValue=""
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password_signin" className="field-label">
              Password
            </label>
            <input
              ref={password_signin}
              type="password"
              autoComplete="current-password"
              className="field-input"
              name="password_signin"
              id="password_signin"
              defaultValue=""
              placeholder="Your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            aria-busy={submitting}
            className="btn btn-primary w-full"
          >
            {submitting ? "Signing in…" : "Sign in"}
          </button>

          <p className="mt-6 text-center text-sm text-ink-muted">
            Don&apos;t have an account?{" "}
            <Anchor
              className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
              to="/signup"
            >
              Create one
            </Anchor>
          </p>
        </form>
      </div>
    </div>
  );
}
