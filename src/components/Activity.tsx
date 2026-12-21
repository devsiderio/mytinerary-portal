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
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    void dispatch(read_activities({ itinerary_id }))
      .unwrap()
      .then((payload) => {
        if (!active) return;
        setLocalActivities(payload.activities);
        setLoading(false);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setError(
          typeof reason === "string"
            ? reason
            : "We couldn't load activities. Please try again."
        );
        setLocalActivities([]);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [itinerary_id, dispatch, reloadKey]);

  if (loading) {
    return (
      <p role="status" className="text-sm font-medium text-ink-muted">
        Loading activities…
      </p>
    );
  }

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-start gap-3">
        <p className="text-sm font-semibold text-ink">{error}</p>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setLoading(true);
            setError(null);
            setReloadKey((value) => value + 1);
          }}
        >
          Try again
        </button>
      </div>
    );
  }

  if (localActivities.length === 0) {
    return (
      <p className="text-sm text-ink-muted">
        No activities listed for this itinerary yet.
      </p>
    );
  }

  return (
    <ul className="grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {localActivities.map((each) => (
        <li
          key={each._id}
          className="overflow-hidden rounded-md border border-line bg-surface"
        >
          <img
            className="aspect-[16/10] w-full object-cover"
            src={each.photo}
            alt={each.name}
            loading="lazy"
          />
          <p className="px-4 py-3 text-sm font-semibold text-ink">
            {each.name}
          </p>
        </li>
      ))}
    </ul>
  );
}
