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
    <div className="flex flex-col border border-gray-300 shadow-md bg-itineraries backdrop-blur-sm p-2 mt-4 rounded-xl w-full md:w-4/6 lg:w-3/6">
      <div className="flex flex-col items-center p-4 rounded-lg bg-white/80">
        <h3 className="text-2xl mb-4 font-bold">{text}</h3>
        <img src={src} alt={alt} className="rounded-lg" />
      </div>
      <div className="border border-gray-300 shadow-md bg-white/80 rounded-xl mt-3">
        <div className="flex flex-col md:flex-row">
          <div className="flex justify-around md:flex-grow mx-4">
            <div className="flex flex-col items-center">
              {user?.photo && (
                <img
                  src={user.photo}
                  alt={`Photo of ${user.name || "the itinerary author"}`}
                  className="w-3/5 md:w-4/5 lg:w-full"
                />
              )}
              <p className="text-xl mt-1 font-semibold text-indigo-800">
                {user?.name ?? "Unknown author"}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-xl font-semibold text-indigo-800">Tags:</p>
              <div className="flex flex-col items-center">
                {tags.map((tag, index) => (
                  <p key={index}>{tag}</p>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-around md:flex-grow mt-1">
            <div className="flex flex-col items-center">
              <p className="text-xl font-semibold text-indigo-800">Duration:</p>
              <p>{formatDuration(duration)}</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-xl font-semibold text-indigo-800">Price:</p>
              <p>{formatPrice(price)}</p>
            </div>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShow((value) => !value)}
        aria-expanded={show}
        aria-controls={panelId}
        className="shadow bg-purple-700 hover:bg-purple-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-900 text-white font-bold my-4 py-2 px-4 w-9/12 md:w-[200px] rounded cursor-pointer text-center m-auto"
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
      {show && (
        <div id={panelId}>
          <Activity itinerary_id={itineraryId} />
        </div>
      )}
    </div>
  );
}
