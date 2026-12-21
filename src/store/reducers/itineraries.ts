import { createReducer } from "@reduxjs/toolkit";
import itinerary_actions from "../actions/itineraries";
import type { Itinerary } from "../../types/api";
const { read_itineraries_from_city } = itinerary_actions;

export interface ItineraryState {
  itineraries_from_city: Itinerary[];
  loading: boolean;
  error: string | null;
}

const initial_state: ItineraryState = {
  itineraries_from_city: [],
  loading: false,
  error: null,
};

const itinerary_reducer = createReducer(initial_state, (builder) =>
  builder
    .addCase(read_itineraries_from_city.pending, (state) => ({
      ...state,
      loading: true,
      error: null,
    }))
    .addCase(read_itineraries_from_city.fulfilled, (state, action) => ({
      ...state,
      itineraries_from_city: action.payload.itineraries_from_city,
      loading: false,
      error: null,
    }))
    .addCase(read_itineraries_from_city.rejected, (state, action) => ({
      ...state,
      itineraries_from_city: [],
      loading: false,
      error: action.payload ?? "We couldn't load itineraries. Please try again.",
    }))
);

export default itinerary_reducer;
