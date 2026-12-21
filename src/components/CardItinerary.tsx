import { useState } from "react";
import Activity from "./Activity";
import { formatDuration, formatPrice } from "../lib/format";
import type { Author } from "../types/api";

interface CardItineraryProps {
  src: string;
  alt: string;
  text: string;
  user?: Author | null;
  tags?: string[];
  duration: number;
  price: number;
  itineraryId: string;
}

export default function CardItinerary({
  src,
  alt,
  text,
  user,
  tags = [],
  duration,
  price,
  itineraryId,
}: CardItineraryProps) {
  const [show, setShow] = useState(false);
  const panelId = `activities-${itineraryId}`;

  return (
    <article className="card overflow-hidden">
      <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="aspect-[16/10] overflow-hidden bg-accent-soft md:aspect-auto md:min-h-64">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <h3 className="text-2xl font-semibold leading-snug text-ink">
            {text}
          </h3>

          <dl className="grid grid-cols-2 gap-4 border-y border-line py-4">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Duration
              </dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {formatDuration(duration)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Price
              </dt>
              <dd className="mt-1 text-base font-semibold text-ink">
                {formatPrice(price)}
              </dd>
            </div>
          </dl>

          <div className="flex items-start gap-3">
            {user?.photo && (
              <img
                src={user.photo}
                alt=""
                loading="lazy"
                className="h-10 w-10 rounded-full object-cover"
              />
            )}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Curated by
              </p>
              <p className="text-sm font-semibold text-ink">
                {user?.name ?? "Unknown author"}
              </p>
            </div>
          </div>

          {tags.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Tags
              </p>
              <ul className="mt-2 flex list-none flex-wrap gap-2 p-0">
                {tags.map((tag, index) => (
                  <li
                    key={`${tag}-${index}`}
                    className="rounded-full bg-teal-soft px-3 py-1 text-xs font-semibold text-teal-dark"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShow((value) => !value)}
            aria-expanded={show}
            aria-controls={panelId}
            className="btn btn-secondary mt-1 self-start"
          >
            {show ? (
              <>
                Hide activities <span aria-hidden="true">↑</span>
              </>
            ) : (
              <>
                View activities <span aria-hidden="true">↓</span>
              </>
            )}
          </button>
        </div>
      </div>
      {show && (
        <div id={panelId} className="border-t border-line bg-paper p-5 sm:p-6">
          <Activity itinerary_id={itineraryId} />
        </div>
      )}
    </article>
  );
}
