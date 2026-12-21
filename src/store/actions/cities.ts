import axios from "axios";
import apiUrl from "../../apiUrl";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type {
  ApiResponse,
  CarouselCity,
  CarouselPayload,
  City,
} from "../../types/api";

const read_carousel = createAsyncThunk<{ carousel: CarouselCity[] }, void>(
  "read_carousel",
  async () => {
    try {
      const data = await axios.get<CarouselPayload>(
        apiUrl + "cities/carousel"
      );
      return { carousel: data.data.data_carousel ?? [] };
    } catch {
      return { carousel: [] };
    }
  }
);

const read_cities = createAsyncThunk<{ cities: City[] }, { text: string }>(
  "read_cities",
  async (obj) => {
    try {
      const searchText = obj.text.trim();
      const data = await axios.get<ApiResponse<City[]>>(
        apiUrl + "cities?city=" + encodeURIComponent(searchText)
      );
      return { cities: data.data.response ?? [] };
    } catch {
      return { cities: [] };
    }
  }
);

const read_city = createAsyncThunk<
  { city: City | null },
  { id: string | undefined }
>("read_city", async (obj) => {
  try {
    const data = await axios.get<ApiResponse<City>>(
      apiUrl + "cities/" + obj.id
    );
    return { city: data.data.response ?? null };
  } catch {
    return { city: null };
  }
});

const city_actions = {
  read_carousel,
  read_cities,
  read_city,
};
export default city_actions;
