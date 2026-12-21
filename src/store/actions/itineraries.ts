import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apiUrl from "../../apiUrl";
import type { ApiResponse, Itinerary } from "../../types/api";

const read_itineraries_from_city = createAsyncThunk<
  { itineraries_from_city: Itinerary[] },
  { city_id: string },
  { rejectValue: string }
>("read_itineraries_from_city", async (obj, { rejectWithValue }) => {
  try {
    const data = await axios.get<ApiResponse<Itinerary[]>>(
      apiUrl + "itineraries?city_id=" + encodeURIComponent(obj.city_id)
    );
    return {
      itineraries_from_city: data.data.response ?? [],
    };
  } catch {
    return rejectWithValue(
      "We couldn't load itineraries for this city. Please try again."
    );
  }
});

const itinerary_actions = { read_itineraries_from_city };
export default itinerary_actions;
