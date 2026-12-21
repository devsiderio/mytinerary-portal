import { Link as Anchor } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-container flex flex-1 flex-col items-center justify-center py-20 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-2 max-w-xl text-4xl font-semibold text-ink sm:text-5xl">
        This page took a wrong turn.
      </h1>
      <p className="text-measure mt-4 text-base leading-relaxed text-ink-muted">
        The page you are looking for doesn&apos;t exist or has moved. Let&apos;s
        get you back to planning.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Anchor to="/" className="btn btn-primary">
          Back to home
        </Anchor>
        <Anchor to="/cities" className="btn btn-secondary">
          Explore cities
        </Anchor>
      </div>
    </div>
  );
}
