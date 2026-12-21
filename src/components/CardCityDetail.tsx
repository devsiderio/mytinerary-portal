import { useEffect, useState } from "react";
import CardItinerary from "../components/CardItinerary";
import BackToCities from "./BackToCities";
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
  const [loadingItineraries, setLoadingItineraries] = useState(true);
  const itineraries = useAppSelector(
    (store) => store.itineraries.itineraries_from_city
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    let active = true;
    void dispatch(read_itineraries_from_city({ city_id: id }))
      .unwrap()
      .then(
        () => {
          if (active) setLoadingItineraries(false);
        },
        () => {
          if (active) setLoadingItineraries(false);
        }
      );
    return () => {
      active = false;
    };
  }, [id, dispatch]);

  return (
    <div className="bg-details rounded-lg w-full flex-grow">
      <div className="w-full flex flex-col items-center my-10 px-2">
        <img src={photo} alt={city} className="rounded-lg w-11/12" />
        <h1 className="text-3xl md:text-4xl lg:text-6xl mt-10 font-bold text-indigo-900 bg-white/85 rounded-lg px-4 py-1 text-center">
          {city}
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl max-w-4xl font-bold my-4 bg-white/85 rounded-lg px-4 py-1 text-center">
          {country}
        </p>
        <p className="w-11/12 max-w-4xl text-center text-black font-medium bg-white/80 rounded-lg p-3">
          {descr}
        </p>
        <BackToCities />
        <h2 className="text-4xl font-bold text-center text-indigo-900 bg-white/85 rounded-lg px-4 py-1 mb-4 mt-24">
          Itineraries
        </h2>
        <button
          type="button"
          onClick={() => setShow((value) => !value)}
          aria-expanded={show}
          aria-controls="itineraries-panel"
          className="shadow bg-purple-700 hover:bg-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900 text-white font-bold py-2 px-4 rounded cursor-pointer w-[200px] text-center"
        >
          {show ? (
            <>
              Hide <span aria-hidden="true">↑</span>
            </>
          ) : (
            <>
              View <span aria-hidden="true">↓</span>
            </>
          )}
        </button>
        {show && (
          <div
            id="itineraries-panel"
            className="w-full flex flex-col items-center"
          >
            {loadingItineraries ? (
              <p
                role="status"
                className="text-2xl font-semibold text-indigo-900 bg-white/85 rounded-lg px-4 py-2 mt-8"
              >
                Loading itineraries…
              </p>
            ) : itineraries.length === 0 ? (
              <div className="flex flex-col justify-center items-center text-center bg-slate-900/80 rounded-xl p-4 mt-6 max-w-lg">
                <p aria-hidden="true" className="text-6xl my-4">
                  🦆
                </p>
                <h3 className="text-3xl font-bold text-white">Ooops!</h3>
                <p className="text-2xl text-center font-bold text-white p-4">
                  There are no itineraries (yet) for this city.
                </p>
              </div>
            ) : (
              <div className="w-full flex flex-col items-center">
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
      </div>
    </div>
  );
}
