import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CardItinerary from "../components/CardItinerary";
import itinerary_actions from "../store/actions/itineraries";
import { useAppDispatch, useAppSelector } from "../store/hooks";
const { read_itineraries_from_city } = itinerary_actions;

interface CardCityDetailProps {
  photo: string;
  country: string;
  city: string;
  descr?: string;
  id: string;
}

export default function CardCityDetail({
  photo,
  country,
  city,
  descr,
  id,
}: CardCityDetailProps) {
  const [show, setShow] = useState(false);
  const itineraries = useAppSelector(
    (store) => store.itineraries.itineraries_from_city
  );
  const loading = useAppSelector((store) => store.itineraries.loading);
  const error = useAppSelector((store) => store.itineraries.error);
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(read_itineraries_from_city({ city_id: id }));
  }, [id, dispatch]);

  return (
    <article className="flex flex-1 flex-col">
      <div className="border-b border-line bg-surface">
        <div className="page-container py-3">
          <Link
            to="/cities"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-teal hover:underline hover:underline-offset-4"
          >
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12l7.5-7.5M3 12h18"
              />
            </svg>
            Back to cities
          </Link>
        </div>
      </div>

      <div className="page-container py-8 sm:py-10">
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <img
            src={photo}
            alt={`${city}, ${country}`}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <header className="mt-8 max-w-3xl">
          <p className="eyebrow">{country}</p>
          <h1 className="mt-1 text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {city}
          </h1>
          {descr && (
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              {descr}
            </p>
          )}
        </header>

        <section className="mt-12" aria-labelledby="itineraries-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Plan your days</p>
              <h2
                id="itineraries-title"
                className="mt-1 text-3xl font-semibold text-ink"
              >
                Itineraries
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShow((value) => !value)}
              aria-expanded={show}
              aria-controls="itineraries-panel"
              className="btn btn-primary self-start sm:self-auto"
            >
              {show ? (
                <>
                  Hide itineraries <span aria-hidden="true">↑</span>
                </>
              ) : (
                <>
                  View itineraries <span aria-hidden="true">↓</span>
                </>
              )}
            </button>
          </div>

          {show && (
            <div id="itineraries-panel" className="mt-6">
              {loading ? (
                <p
                  role="status"
                  className="text-base font-medium text-ink-muted"
                >
                  Loading itineraries…
                </p>
              ) : error ? (
                <div role="alert" className="card max-w-xl p-6">
                  <p className="text-sm font-semibold text-ink">{error}</p>
                  <button
                    type="button"
                    className="btn btn-primary mt-4"
                    onClick={() =>
                      void dispatch(read_itineraries_from_city({ city_id: id }))
                    }
                  >
                    Try again
                  </button>
                </div>
              ) : itineraries.length === 0 ? (
                <div className="card max-w-xl p-6">
                  <h3 className="text-xl font-semibold text-ink">
                    No itineraries yet
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    There are no itineraries for this city yet. Check back soon.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {itineraries.map((each) => {
                    const cityRef =
                      typeof each.city_id === "object" ? each.city_id : null;
                    return (
                      <CardItinerary
                        key={each._id}
                        src={each.photo}
                        alt={each.name}
                        text={each.name}
                        user={cityRef?.admin_id}
                        tags={each.tags}
                        duration={each.duration}
                        price={each.price}
                        itineraryId={each._id}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
