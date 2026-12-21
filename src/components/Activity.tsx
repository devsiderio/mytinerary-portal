import { useEffect, useState } from "react";
import activity_actions from "../store/actions/activities";
import type { Activity as ActivityItem } from "../types/api";
import { useAppDispatch } from "../store/hooks";
const { read_activities } = activity_actions;

interface ActivityProps {
  itinerary_id: string;
}

export default function Activity({ itinerary_id }: ActivityProps) {
  const dispatch = useAppDispatch();
  const [localActivities, setLocalActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    void dispatch(read_activities({ itinerary_id }))
      .unwrap()
      .then((payload) => {
        if (!active) return;
        setLocalActivities(payload.activities);
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [itinerary_id, dispatch]);

  if (loading) {
    return (
      <p role="status" className="py-3 text-center font-semibold">
        Loading activities…
      </p>
    );
  }

  if (localActivities.length === 0) {
    return (
      <p className="py-3 text-center font-semibold bg-white/80 rounded-md">
        No activities listed yet.
      </p>
    );
  }

  return (
    <div className="mb-4 flex flex-col md:flex-row flex-wrap justify-center items-center bg-white/70 rounded-md p-2">
      {localActivities.map((each) => (
        <div
          key={each._id}
          className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 flex flex-col rounded-xl p-2 m-2 border border-gray-300 shadow-md bg-white"
        >
          <img
            className="w-full h-[130px] object-cover rounded-t-xl"
            src={each.photo}
            alt={each.name}
            loading="lazy"
          />
          <p className="text-lg font-bold mt-2 text-center">{each.name}</p>
        </div>
      ))}
    </div>
  );
}
