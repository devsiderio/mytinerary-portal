import { Suspense } from "react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-white mx-auto">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-indigo-800 focus:shadow"
      >
        Skip to main content
      </a>
      <NavBar />
      <main id="main-content" tabIndex={-1} className="flex flex-col flex-grow">
        <Suspense
          fallback={
            <p
              role="status"
              className="flex flex-grow items-center justify-center p-8 text-2xl font-semibold text-indigo-700"
            >
              Loading…
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
