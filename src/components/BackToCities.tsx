import { Link as Anchor } from "react-router-dom";

function BackToCities() {
  return (
    <Anchor
      to="/cities"
      className="fixed bottom-20 right-5 bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-2 px-4 rounded-full shadow-md transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900"
    >
      <span aria-hidden="true">↩</span> Back to Cities
    </Anchor>
  );
}

export default BackToCities;
