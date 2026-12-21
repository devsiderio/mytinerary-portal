import { Link } from "react-router-dom";

interface CardPolaroidProps {
  src: string;
  alt: string;
  text: string;
  id: string;
}

export default function CardPolaroid({
  src,
  alt,
  text,
  id,
}: CardPolaroidProps) {
  return (
    <Link
      to={"/city/" + id}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-line-strong"
    >
      <div className="aspect-[4/3] overflow-hidden bg-accent-soft">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <p className="font-display text-lg font-semibold text-ink">{text}</p>
        <svg
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.75}
          stroke="currentColor"
          className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5L21 12l-7.5 7.5M21 12H3"
          />
        </svg>
      </div>
    </Link>
  );
}
