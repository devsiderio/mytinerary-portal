import axios from "axios";
import apiUrl from "../../apiUrl";
import { createAsyncThunk } from "@reduxjs/toolkit";

const read_carousel = createAsyncThunk("read_carousel", async () => {
  try {
    const data = await axios(apiUrl + "cities/carousel");
    return { carousel: data.data.data_carousel ?? [] };
  } catch {
    return { carousel: [] };
  }
});

const read_cities = createAsyncThunk("read_cities", async (obj) => {
  try {
    const searchText = obj.text.trim();
    const data = await axios(
      apiUrl + "cities?city=" + encodeURIComponent(searchText)
    );
    return { cities: data.data.response ?? [] };
  } catch {
    return { cities: [] };
  }
});

const read_city = createAsyncThunk("read_city", async (obj) => {
  try {
    const data = await axios(apiUrl + "cities/" + obj.id);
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
