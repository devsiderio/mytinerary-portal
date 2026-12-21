import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import city_actions from "../store/actions/cities";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import CardCityDetail from "../components/CardCityDetail";
const { read_city } = city_actions;

export default function CityDetail() {
  const { city_id } = useParams<{ city_id: string }>();
  const dispatch = useAppDispatch();
  const city = useAppSelector((store) => store.cities.city);
  const cityLoaded = useAppSelector((store) => store.cities.cityLoaded);
  const cityError = useAppSelector((store) => store.cities.cityError);

  useEffect(() => {
    if (city_id) {
      void dispatch(read_city({ id: city_id }));
    }
  }, [city_id, dispatch]);

  if (!cityLoaded) {
    return (
      <div className="page-container flex flex-1 items-center justify-center py-16">
        <p
          role="status"
          className="text-base font-medium text-ink-muted"
        >
          Loading city details…
        </p>
      </div>
    );
  }

  if (cityError) {
    return (
      <div className="page-container py-16">
        <div role="alert" className="card mx-auto max-w-xl p-6 text-center">
          <p className="eyebrow">City guide</p>
          <h1 className="mt-1 text-2xl font-semibold text-ink">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {cityError}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() =>
                city_id && void dispatch(read_city({ id: city_id }))
              }
            >
              Try again
            </button>
            <Link to="/cities" className="btn btn-secondary">
              Back to cities
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!city || !city_id) {
    return (
      <div className="page-container py-16">
        <div className="card mx-auto max-w-xl p-6 text-center">
          <p className="eyebrow">City guide</p>
          <h1 className="mt-1 text-3xl font-semibold text-ink">
            City not found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            The city you are looking for does not exist or is no longer
            available.
          </p>
          <Link to="/cities" className="btn btn-primary mt-6">
            Back to cities
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col">
      <CardCityDetail
        key={city_id}
        photo={city.photo}
        city={city.city}
        country={city.country}
        descr={city.description}
        id={city_id}
      />
    </div>
  );
}
