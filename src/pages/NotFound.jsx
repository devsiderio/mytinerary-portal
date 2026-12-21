import { Link as Anchor } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col m-8 flex-grow items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-indigo-800 mb-4">
        Error 404 <span aria-hidden="true">🥺</span>
      </h1>
      <p className="mb-6">Page not found.</p>
      <Anchor
        to="/"
        className="bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-2 px-4 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900"
      >
        Go to Home
      </Anchor>
    </div>
  );
}
