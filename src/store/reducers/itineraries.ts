import { createReducer } from "@reduxjs/toolkit";
import itinerary_actions from "../actions/itineraries";
import type { Itinerary } from "../../types/api";
const { read_itineraries_from_city } = itinerary_actions;

export interface ItineraryState {
  itineraries_from_city: Itinerary[];
}

const initial_state: ItineraryState = {
  itineraries_from_city: [],
};

const itinerary_reducer = createReducer(initial_state, (builder) =>
  builder.addCase(read_itineraries_from_city.fulfilled, (state, action) => ({
    ...state,
    itineraries_from_city: action.payload.itineraries_from_city,
  }))
);

export default itinerary_reducer;
