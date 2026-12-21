import { Link as Anchor } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-4 px-4 py-8">
        <Anchor
          to="/"
          className="text-xl md:text-2xl font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          MyTinerary
        </Anchor>

        <nav aria-label="Footer" className="flex flex-wrap gap-6 mr-4">
          <Anchor
            to="/cities"
            className="text-base md:text-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Cities
          </Anchor>
          <a
            href="https://github.com/devsiderio"
            target="_blank"
            rel="noreferrer"
            className="text-base md:text-lg font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
