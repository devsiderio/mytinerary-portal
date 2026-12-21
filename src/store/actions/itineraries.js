import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import apiUrl from "../../apiUrl";

const read_itineraries_from_city = createAsyncThunk(
  "read_itineraries_from_city",
  async (obj) => {
    try {
      const data = await axios(
        apiUrl + "itineraries?city_id=" + encodeURIComponent(obj.city_id)
      );
      return {
        itineraries_from_city: data.data.response ?? [],
      };
    } catch {
      return {
        itineraries_from_city: [],
      };
    }
  }
);

const itinerary_actions = { read_itineraries_from_city };
export default itinerary_actions;
