import { Link } from "react-router-dom";

interface CardCityProps {
  src: string;
  alt: string;
  text: string;
  country?: string;
  id: string;
}

function CardCity({ src, alt, text, country, id }: CardCityProps) {
  return (
    <Link
      to={"/city/" + id}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-colors hover:border-line-strong"
    >
      <div className="aspect-[4/3] overflow-hidden bg-accent-soft">
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col px-4 py-4">
        {country && (
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal">
            {country}
          </p>
        )}
        <h3 className="mt-1 font-display text-xl font-semibold text-ink">
          {text}
        </h3>
        <span className="mt-3 text-sm font-semibold text-accent group-hover:underline group-hover:underline-offset-4">
          View guide
        </span>
      </div>
    </Link>
  );
}

export default CardCity;
