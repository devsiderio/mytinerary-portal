import { Link as Anchor, useParams } from "react-router-dom";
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

  useEffect(() => {
    void dispatch(read_city({ id: city_id }));
  }, [city_id, dispatch]);

  if (!cityLoaded) {
    return (
      <div className="flex flex-col flex-grow items-center justify-center p-8">
        <p role="status" className="text-2xl font-semibold text-indigo-800">
          Loading city details…
        </p>
      </div>
    );
  }

  if (!city || !city_id) {
    return (
      <div className="flex flex-col flex-grow items-center justify-center p-8 text-center">
        <h1 className="text-4xl font-bold text-indigo-800 mb-4">
          City not found
        </h1>
        <p className="mb-6">
          The city you are looking for does not exist or could not be loaded.
        </p>
        <Anchor
          to="/cities"
          className="bg-indigo-700 hover:bg-indigo-800 text-white font-semibold py-2 px-4 rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900"
        >
          Back to Cities
        </Anchor>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-grow items-center justify-center">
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
