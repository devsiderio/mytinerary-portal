import { createReducer } from "@reduxjs/toolkit";
import city_actions from "../actions/cities";
import type { CarouselCity, City } from "../../types/api";
const { read_carousel, read_cities, read_city } = city_actions;

export interface CityState {
  carousel: CarouselCity[];
  carouselLoaded: boolean;
  cities: City[];
  loading: boolean;
  city: City | null;
  cityLoaded: boolean;
}

const initial_state: CityState = {
  carousel: [],
  carouselLoaded: false,
  cities: [],
  loading: true,
  city: null,
  cityLoaded: false,
};

const city_reducer = createReducer(initial_state, (builder) =>
  builder
    .addCase(read_carousel.fulfilled, (state, action) => ({
      ...state,
      carousel: action.payload.carousel,
      carouselLoaded: true,
    }))
    .addCase(read_cities.pending, (state) => ({
      ...state,
      loading: true,
    }))
    .addCase(read_cities.fulfilled, (state, action) => ({
      ...state,
      cities: action.payload.cities,
      loading: false,
    }))
    .addCase(read_city.pending, (state) => ({
      ...state,
      city: null,
      cityLoaded: false,
    }))
    .addCase(read_city.fulfilled, (state, action) => ({
      ...state,
      city: action.payload.city,
      cityLoaded: true,
    }))
);

export default city_reducer;
