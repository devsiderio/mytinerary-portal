import axios from "axios";
import apiUrl from "../../apiUrl";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type {
  ApiResponse,
  CarouselCity,
  CarouselPayload,
  City,
} from "../../types/api";

const read_carousel = createAsyncThunk<
  { carousel: CarouselCity[] },
  void,
  { rejectValue: string }
>("read_carousel", async (_arg, { rejectWithValue }) => {
  try {
    const data = await axios.get<CarouselPayload>(apiUrl + "cities/carousel");
    return { carousel: data.data.data_carousel ?? [] };
  } catch {
    return rejectWithValue(
      "We couldn't load popular destinations. Please try again."
    );
  }
});

const read_cities = createAsyncThunk<
  { cities: City[] },
  { text: string },
  { rejectValue: string }
>("read_cities", async (obj, { rejectWithValue }) => {
  try {
    const searchText = obj.text.trim();
    const data = await axios.get<ApiResponse<City[]>>(
      apiUrl + "cities?city=" + encodeURIComponent(searchText)
    );
    return { cities: data.data.response ?? [] };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return { cities: [] };
    }
    return rejectWithValue(
      "We couldn't load cities. Check your connection and try again."
    );
  }
});

const read_city = createAsyncThunk<
  { city: City | null },
  { id: string },
  { rejectValue: string }
>("read_city", async (obj, { rejectWithValue }) => {
  try {
    const data = await axios.get<ApiResponse<City>>(
      apiUrl + "cities/" + encodeURIComponent(obj.id)
    );
    return { city: data.data.response ?? null };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return { city: null };
    }
    return rejectWithValue(
      "We couldn't load this city. Check your connection and try again."
    );
  }
});

const city_actions = {
  read_carousel,
  read_cities,
  read_city,
};
export default city_actions;
