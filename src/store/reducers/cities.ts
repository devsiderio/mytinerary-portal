import { createReducer } from "@reduxjs/toolkit";
import city_actions from "../actions/cities";
import type { CarouselCity, City } from "../../types/api";
const { read_carousel, read_cities, read_city } = city_actions;

export interface CityState {
  carousel: CarouselCity[];
  carouselLoaded: boolean;
  carouselError: string | null;
  cities: City[];
  loading: boolean;
  citiesError: string | null;
  city: City | null;
  cityLoaded: boolean;
  cityError: string | null;
}

const initial_state: CityState = {
  carousel: [],
  carouselLoaded: false,
  carouselError: null,
  cities: [],
  loading: true,
  citiesError: null,
  city: null,
  cityLoaded: false,
  cityError: null,
};

const genericError = "Something went wrong. Please try again.";

const city_reducer = createReducer(initial_state, (builder) =>
  builder
    .addCase(read_carousel.pending, (state) => ({
      ...state,
      carouselError: null,
    }))
    .addCase(read_carousel.fulfilled, (state, action) => ({
      ...state,
      carousel: action.payload.carousel,
      carouselLoaded: true,
      carouselError: null,
    }))
    .addCase(read_carousel.rejected, (state, action) => ({
      ...state,
      carousel: [],
      carouselLoaded: true,
      carouselError: action.payload ?? genericError,
    }))
    .addCase(read_cities.pending, (state) => ({
      ...state,
      loading: true,
      citiesError: null,
    }))
    .addCase(read_cities.fulfilled, (state, action) => ({
      ...state,
      cities: action.payload.cities,
      loading: false,
      citiesError: null,
    }))
    .addCase(read_cities.rejected, (state, action) => ({
      ...state,
      cities: [],
      loading: false,
      citiesError: action.payload ?? genericError,
    }))
    .addCase(read_city.pending, (state) => ({
      ...state,
      city: null,
      cityLoaded: false,
      cityError: null,
    }))
    .addCase(read_city.fulfilled, (state, action) => ({
      ...state,
      city: action.payload.city,
      cityLoaded: true,
      cityError: null,
    }))
    .addCase(read_city.rejected, (state, action) => ({
      ...state,
      city: null,
      cityLoaded: true,
      cityError: action.payload ?? genericError,
    }))
);

export default city_reducer;
