import { describe, expect, it } from "vitest";
import itinerary_reducer from "./itineraries";
import itinerary_actions from "../actions/itineraries";
const { read_itineraries_from_city } = itinerary_actions;

const initial = itinerary_reducer(undefined, { type: "@@INIT" });

describe("itinerarios reducer", () => {
  it("arranca vacío, sin cargar y sin error", () => {
    expect(initial).toEqual({
      itineraries_from_city: [],
      loading: false,
      error: null,
    });
  });

  it("marca loading y guarda los itinerarios", () => {
    const pending = itinerary_reducer(initial, {
      type: read_itineraries_from_city.pending.type,
    });
    expect(pending.loading).toBe(true);
    const done = itinerary_reducer(
      pending,
      read_itineraries_from_city.fulfilled(
        {
          itineraries_from_city: [
            {
              _id: "i1",
              name: "Tour",
              photo: "https://example.com/tour.jpg",
              price: 100,
              duration: 60,
              tags: ["#test"],
            },
          ],
        },
        "req-1",
        { city_id: "c1" }
      )
    );
    expect(done.loading).toBe(false);
    expect(done.itineraries_from_city).toHaveLength(1);
    expect(done.error).toBe(null);
  });

  it("expone error cuando la carga falla", () => {
    const rejected = itinerary_reducer(initial, {
      type: read_itineraries_from_city.rejected.type,
      payload: "Falló la red",
    });
    expect(rejected.loading).toBe(false);
    expect(rejected.itineraries_from_city).toEqual([]);
    expect(rejected.error).toBe("Falló la red");
  });
});
