import { useState, useEffect } from "react";
import CardCity from "../components/CardCity";
import city_actions from "../store/actions/cities";
import { useAppDispatch, useAppSelector } from "../store/hooks";
const { read_cities } = city_actions;

const skeletonCards = Array.from({ length: 8 }, (_, index) => index);

export default function Cities() {
  const cities = useAppSelector((store) => store.cities.cities);
  const isLoading = useAppSelector((store) => store.cities.loading);
  const citiesError = useAppSelector((store) => store.cities.citiesError);
  const [search, setSearch] = useState("");
  const dispatch = useAppDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      void dispatch(read_cities({ text: search }));
    }, 300);
    return () => clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <div className="page-container flex-1 py-10 sm:py-14">
      <header className="max-w-2xl">
        <p className="eyebrow">Destinations</p>
        <h1 className="mt-1 text-4xl font-semibold text-ink sm:text-5xl">
          Cities
        </h1>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Search the collection and open a city guide to see its itineraries.
        </p>
      </header>

      <div className="mt-8 max-w-md">
        <label htmlFor="search" className="field-label">
          Search cities
        </label>
        <input
          type="search"
          className="field-input"
          name="search"
          placeholder="Try “Bali” or “Roma”"
          id="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <section className="mt-8" aria-label="City results" aria-busy={isLoading}>
        {isLoading ? (
          <>
            <p
              role="status"
              className="text-base font-medium text-ink-muted"
            >
              Loading cities…
            </p>
            <div
              className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              aria-hidden="true"
            >
              {skeletonCards.map((item) => (
                <div key={item} className="card overflow-hidden">
                  <div className="aspect-[4/3] bg-accent-soft" />
                  <div className="space-y-3 p-4">
                    <div className="h-3 w-1/3 rounded bg-line" />
                    <div className="h-5 w-2/3 rounded bg-line" />
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : citiesError ? (
          <div role="alert" className="card max-w-xl p-6">
            <h2 className="text-xl font-semibold text-ink">
              We couldn&apos;t load cities
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {citiesError}
            </p>
            <button
              type="button"
              className="btn btn-primary mt-5"
              onClick={() => void dispatch(read_cities({ text: search }))}
            >
              Try again
            </button>
          </div>
        ) : cities.length === 0 ? (
          <div className="card max-w-xl p-6" role="status">
            <h2 className="text-xl font-semibold text-ink">No cities found</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              We couldn&apos;t find a city matching that search. Try a different
              name or clear the search.
            </p>
            {search.trim() && (
              <button
                type="button"
                className="btn btn-secondary mt-5"
                onClick={() => setSearch("")}
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            <p role="status" className="sr-only">
              {cities.length} cities found
            </p>
            <ul className="grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {cities.map((each) => (
                <li key={each._id} className="flex">
                  <CardCity
                    src={each.photo}
                    alt={each.city}
                    text={each.city}
                    country={each.country}
                    id={each._id}
                  />
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </div>
  );
}
