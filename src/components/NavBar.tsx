import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import user_actions from "../store/actions/users";
import { useAppDispatch, useAppSelector } from "../store/hooks";
const { signout } = user_actions;

export default function NavBar() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(
    (state) => state.users.isAuthenticated
  );

  const menuButton = useRef<HTMLButtonElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return;

    const handleCloseMenu = (event: MouseEvent) => {
      if (
        menuButton.current &&
        event.target instanceof Node &&
        !menuButton.current.contains(event.target)
      ) {
        const menu = document.getElementById("mobile-menu");
        if (menu && menu.contains(event.target)) return;
        setShow(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShow(false);
        menuButton.current?.focus();
      }
    };

    document.addEventListener("click", handleCloseMenu);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleCloseMenu);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [show]);

  const handleSignOut = () => {
    void dispatch(signout());
    setShow(false);
  };

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold transition-colors ${
      isActive
        ? "bg-accent-soft text-accent-dark"
        : "text-ink hover:bg-paper"
    }`;

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex min-h-11 items-center rounded-md px-3 text-base font-semibold ${
      isActive
        ? "bg-accent-soft text-accent-dark"
        : "text-ink hover:bg-paper"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="font-display text-2xl font-semibold tracking-tight text-ink hover:text-accent"
        >
          MyTinerary
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Main" className="flex items-center gap-1">
            <NavLink to="/" end className={desktopLinkClass}>
              Home
            </NavLink>
            <NavLink to="/cities" className={desktopLinkClass}>
              Cities
            </NavLink>
          </nav>
          {isAuthenticated ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="btn btn-secondary"
            >
              Sign out
            </button>
          ) : (
            <Link to="/signin" className="btn btn-primary">
              Sign in
            </Link>
          )}
        </div>

        <button
          type="button"
          ref={menuButton}
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "Close menu" : "Open menu"}
          aria-expanded={show}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line-strong bg-surface text-ink hover:border-ink hover:bg-paper md:hidden"
        >
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.75}
            stroke="currentColor"
            className="h-6 w-6"
          >
            {show ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      {show && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-t border-line bg-surface md:hidden"
        >
          <div className="page-container flex flex-col gap-1 py-3">
            <NavLink
              to="/"
              end
              className={mobileLinkClass}
              onClick={() => setShow(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/cities"
              className={mobileLinkClass}
              onClick={() => setShow(false)}
            >
              Cities
            </NavLink>
            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="btn btn-secondary mt-2 w-full"
              >
                Sign out
              </button>
            ) : (
              <Link
                to="/signin"
                className="btn btn-primary mt-2 w-full"
                onClick={() => setShow(false)}
              >
                Sign in
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
