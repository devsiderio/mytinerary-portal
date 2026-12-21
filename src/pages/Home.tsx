import { Link } from "react-router-dom";
import { useEffect } from "react";
import Carousel from "../components/Carousel";
import city_actions from "../store/actions/cities";
import { useAppDispatch, useAppSelector } from "../store/hooks";
const { read_carousel } = city_actions;

const steps = [
  {
    title: "Discover cities",
    text: "Browse destinations with a short guide from someone who knows the city.",
  },
  {
    title: "Compare itineraries",
    text: "See how long each plan takes and what it costs before opening the details.",
  },
  {
    title: "Open the activities",
    text: "Expand any itinerary to check the individual activities it includes.",
  },
];

export default function Home() {
  const carousel = useAppSelector((store) => store.cities.carousel);
  const carouselLoaded = useAppSelector(
    (store) => store.cities.carouselLoaded
  );
  const carouselError = useAppSelector(
    (store) => store.cities.carouselError
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!carouselLoaded) {
      void dispatch(read_carousel());
    }
  }, [dispatch, carouselLoaded]);

  return (
    <div className="flex flex-1 flex-col">
      <section className="border-b border-line bg-surface">
        <div className="page-container py-14 sm:py-20">
          <p className="eyebrow">Travel guides by people who live there</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Find your next trip, city by city.
          </h1>
          <p className="text-measure mt-5 text-lg leading-relaxed text-ink-muted">
            MyTinerary collects real itineraries from insiders who know and love
            their cities, so you can plan a trip that feels personal, not
            generic.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/cities" className="btn btn-primary">
              Explore cities
            </Link>
            <a href="#popular" className="btn btn-secondary">
              See popular guides
            </a>
          </div>
        </div>
      </section>

      <section
        id="popular"
        className="page-container py-14 sm:py-16"
        aria-labelledby="popular-title"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Community picks</p>
            <h2
              id="popular-title"
              className="mt-1 text-3xl font-semibold text-ink sm:text-4xl"
            >
              Popular destinations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-muted">
            Browse the cities travelers are planning around right now.
          </p>
        </div>

        {!carouselLoaded ? (
          <p
            role="status"
            className="rounded-lg border border-line bg-surface p-6 text-base font-medium text-ink-muted"
          >
            Loading destinations…
          </p>
        ) : carouselError ? (
          <div role="alert" className="card max-w-xl p-6">
            <h3 className="text-xl font-semibold text-ink">
              We couldn&apos;t load destinations
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {carouselError}
            </p>
            <button
              type="button"
              className="btn btn-primary mt-5"
              onClick={() => void dispatch(read_carousel())}
            >
              Try again
            </button>
          </div>
        ) : carousel.length === 0 ? (
          <div className="card max-w-xl p-6">
            <p className="text-base leading-relaxed text-ink-muted">
              No destinations to show right now.{" "}
              <Link
                to="/cities"
                className="font-semibold text-accent underline underline-offset-4 hover:text-accent-dark"
              >
                Browse all cities
              </Link>
              .
            </p>
          </div>
        ) : (
          <Carousel data={carousel} />
        )}
      </section>

      <section
        className="border-t border-line bg-surface"
        aria-labelledby="how-title"
      >
        <div className="page-container py-14 sm:py-16">
          <p className="eyebrow">How it works</p>
          <h2
            id="how-title"
            className="mt-1 text-3xl font-semibold text-ink sm:text-4xl"
          >
            Plan with local knowledge
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="border-t-2 border-accent pt-4">
                <p className="text-xs font-semibold text-ink-muted">
                  Step {index + 1}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
