import { useState, useEffect, useRef } from "react";
import { Link as Anchor } from "react-router-dom";
import Display from "./Display";
import Label from "./Label";
import ProfileIcon from "./ProfileIcon";
import user_actions from "../store/actions/users";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { NavOption } from "../types/ui";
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

  const options: NavOption[] = [
    { to: "/", title: "Home" },
    { to: "/cities", title: "Cities" },
    isAuthenticated
      ? {
          title: "Sign out",
          icon: <ProfileIcon />,
          backgroundColor: "#b91c1c",
          color: "white",
          onClick: handleSignOut,
        }
      : {
          to: "/signin",
          title: "Sign In",
          icon: <ProfileIcon />,
          backgroundColor: "#4338ca",
          color: "white",
        },
  ];

  return (
    <header className="bg-navbar relative">
      <div className="flex mx-auto flex-row justify-between max-w-7xl items-center py-4 px-4 md:px-8 lg:px-16 xl:px-32">
        <button
          type="button"
          ref={menuButton}
          onClick={() => setShow((value) => !value)}
          aria-label={show ? "Close menu" : "Open menu"}
          aria-expanded={show}
          aria-controls="mobile-menu"
          className="flex md:hidden w-[50px] h-[50px] bg-black/30 p-[5px] rounded-xl cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900"
        >
          <svg
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-full h-full text-black"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
        {show && <Display id="mobile-menu" options={options} />}
        <div className="w-full justify-center flex md:justify-between items-center">
          <Anchor
            to="/"
            className="text-white text-3xl font-bold mb-4 mt-4 md:mt-0 md:text-4xl md:mb-0 bg-indigo-800/80 rounded-lg px-3 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900"
          >
            MyTinerary
          </Anchor>
          <Label options={options} />
        </div>
      </div>
    </header>
  );
}
