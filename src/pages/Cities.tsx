import { useState, useEffect } from "react";
import CardCity from "../components/CardCity";
import city_actions from "../store/actions/cities";
import { useAppDispatch, useAppSelector } from "../store/hooks";
const { read_cities } = city_actions;

export default function Cities() {
  const cities = useAppSelector((store) => store.cities.cities);
  const isLoading = useAppSelector((store) => store.cities.loading);
  const [search, setSearch] = useState("");
  const dispatch = useAppDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      void dispatch(read_cities({ text: search }));
    }, 300);
    return () => clearTimeout(timer);
  }, [search, dispatch]);

  return (
    <div className="bg-cities flex-grow">
      <div className="flex flex-col m-8 items-center">
        <h1 className="text-4xl font-bold text-indigo-900 mb-4 bg-white/85 rounded-lg px-4 py-1">
          Cities
        </h1>

        <div className="mb-3 w-11/12 max-w-md">
          <label htmlFor="search" className="sr-only">
            Search cities
          </label>
          <input
            type="search"
            className="w-full flex-auto rounded border border-solid border-indigo-400 bg-white px-4 py-2 leading-[1.6] text-blue-900 outline-none transition duration-200 ease-in-out focus:border-indigo-700 focus:shadow-[inset_0_0_0_2px_rgb(55,48,163)]"
            name="search"
            placeholder="Search cities..."
            id="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="flex flex-row flex-wrap items-center justify-center mt-10">
          {isLoading ? (
            <p
              role="status"
              className="text-2xl flex justify-center items-center mt-40 font-semibold text-indigo-900 bg-white/85 rounded-lg px-4 py-2 mb-4"
            >
              Loading cities…
            </p>
          ) : cities.length === 0 ? (
            <div className="flex-col flex justify-center items-center mt-10 text-center bg-white/85 rounded-xl p-6">
              <h2 className="text-4xl font-bold text-center text-indigo-900 mb-4">
                We couldn&apos;t find that city!
              </h2>
              <p aria-hidden="true" className="text-6xl my-3">
                🦆
              </p>
              <p className="text-center font-bold text-2xl p-4">
                Try searching something different...
              </p>
            </div>
          ) : (
            cities.map((each) => (
              <CardCity
                key={each._id}
                src={each.photo}
                alt={each.city}
                text={each.city}
                id={each._id}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
