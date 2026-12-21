import { Link as Anchor } from "react-router-dom";
import { useEffect } from "react";
import Carousel from "../components/Carousel";
import city_actions from "../store/actions/cities";
import { useAppDispatch, useAppSelector } from "../store/hooks";
const { read_carousel } = city_actions;

export default function Home() {
  const carousel = useAppSelector((store) => store.cities.carousel);
  const carouselLoaded = useAppSelector(
    (store) => store.cities.carouselLoaded
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!carouselLoaded) {
      void dispatch(read_carousel());
    }
  }, [dispatch, carouselLoaded]);

  return (
    <div className="bg-home flex-grow">
      <div className="flex-grow items-center justify-center max-w-7xl px-4 m-auto my-16">
        <div className="md:min-h-[300px] px-4 my-16">
          <h1 className="text-5xl md:text-6xl font-bold flex text-indigo-800 mb-10 justify-center m-auto">
            MyTinerary
          </h1>
          <p className="w-9/12 md:w-full text-indigo-900 justify-center text-center m-auto text-lg md:text-2xl font-semibold flex mb-10">
            Find your perfect trip, designed by insiders who know and love their
            cities!
          </p>
          <p
            aria-hidden="true"
            className="w-full text-zinc-900 justify-center m-auto text-lg md:text-4xl font-semibold flex mb-8 md:mb-16"
          >
            🤩🏞️🤩
          </p>
        </div>
        <div className="self-stretch items-center flex-col my-16">
          <div className="flex-col md:flex-col mb-16">
            <h2 className="self-stretch text-indigo-800 text-2xl md:text-3xl font-bold flex justify-center">
              Popular MyTineraries!
            </h2>
            <div className="flex justify-center items-center">
              {!carouselLoaded ? (
                <p
                  role="status"
                  className="text-2xl font-semibold text-indigo-800"
                >
                  Loading carousel…
                </p>
              ) : carousel.length === 0 ? (
                <p className="text-2xl font-semibold text-indigo-800">
                  No cities to show right now.
                </p>
              ) : (
                <Carousel data={carousel} />
              )}
            </div>
          </div>
          <div className="w-full flex-col justify-center gap-10 inline-flex mt-16">
            <h2 className="self-stretch text-indigo-800 justify-center text-center text-3xl md:text-4xl font-bold flex">
              Find the perfect destination
            </h2>

            <p className="w-full justify-center text-indigo-900 text-center text-lg md:text-2xl font-semibold flex">
              Our app will help you find the perfect path for your next trip.
              With an easy-to-use interface and a host of itinerary options,
              planning your next trip has never been easier.
            </p>
            <Anchor
              to="/cities"
              className="w-[200px] md:w-[346px] px-5 py-4 bg-indigo-700 hover:bg-indigo-800 rounded-lg justify-center m-auto gap-4 inline-flex focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-900"
            >
              <span className="text-white text-xl font-semibold">
                View More
              </span>
            </Anchor>
          </div>
        </div>
      </div>
    </div>
  );
}
