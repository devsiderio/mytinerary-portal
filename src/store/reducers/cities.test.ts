import { describe, expect, it } from "vitest";
import city_reducer from "./cities";
import city_actions from "../actions/cities";
const { read_carousel, read_cities, read_city } = city_actions;

const initial = city_reducer(undefined, { type: "@@INIT" });
const bali = {
  _id: "1",
  city: "Bali",
  country: "Indonesia",
  photo: "https://example.com/bali.jpg",
};

describe("ciudades reducer", () => {
  it("arranca cargando ciudades y sin datos", () => {
    expect(initial.carousel).toEqual([]);
    expect(initial.carouselLoaded).toBe(false);
    expect(initial.loading).toBe(true);
    expect(initial.city).toBe(null);
    expect(initial.cityLoaded).toBe(false);
    expect(initial.citiesError).toBe(null);
  });

  it("marca el carrusel como cargado aunque venga vacío", () => {
    const state = city_reducer(
      initial,
      read_carousel.fulfilled({ carousel: [] }, "req-1", undefined)
    );
    expect(state.carouselLoaded).toBe(true);
    expect(state.carousel).toEqual([]);
  });

  it("guarda las ciudades y apaga el estado de carga", () => {
    const pending = city_reducer(initial, { type: read_cities.pending.type });
    expect(pending.loading).toBe(true);
    const done = city_reducer(
      pending,
      read_cities.fulfilled({ cities: [bali] }, "req-2", { text: "" })
    );
    expect(done.loading).toBe(false);
    expect(done.cities).toHaveLength(1);
    expect(done.citiesError).toBe(null);
  });

  it("expone un error de carga de ciudades y apaga el loading", () => {
    const pending = city_reducer(initial, { type: read_cities.pending.type });
    const rejected = city_reducer(pending, {
      type: read_cities.rejected.type,
      payload: "Sin conexión",
    });
    expect(rejected.loading).toBe(false);
    expect(rejected.cities).toEqual([]);
    expect(rejected.citiesError).toBe("Sin conexión");
  });

  it("expone errores del carrusel y del detalle de ciudad", () => {
    const carousel = city_reducer(initial, {
      type: read_carousel.rejected.type,
      payload: "Carrusel caído",
    });
    expect(carousel.carouselLoaded).toBe(true);
    expect(carousel.carouselError).toBe("Carrusel caído");

    const city = city_reducer(initial, {
      type: read_city.rejected.type,
      payload: "Ciudad caída",
    });
    expect(city.city).toBe(null);
    expect(city.cityLoaded).toBe(true);
    expect(city.cityError).toBe("Ciudad caída");
  });

  it("una ciudad inexistente queda en null y cargada sin error", () => {
    const state = city_reducer(
      initial,
      read_city.fulfilled({ city: null }, "req-3", { id: "x" })
    );
    expect(state.city).toBe(null);
    expect(state.cityLoaded).toBe(true);
    expect(state.cityError).toBe(null);
  });

  it("guarda la ciudad encontrada", () => {
    const state = city_reducer(
      initial,
      read_city.fulfilled({ city: bali }, "req-4", { id: "1" })
    );
    expect(state.city?.city).toBe("Bali");
    expect(state.cityLoaded).toBe(true);
  });
});
