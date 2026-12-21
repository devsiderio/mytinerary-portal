import { describe, expect, it } from "vitest";
import city_reducer from "./cities";
import city_actions from "../actions/cities";
const { read_carousel, read_cities, read_city } = city_actions;

const initial = city_reducer(undefined, { type: "@@INIT" });

describe("ciudades reducer", () => {
  it("arranca cargando ciudades y sin datos", () => {
    expect(initial.carousel).toEqual([]);
    expect(initial.carouselLoaded).toBe(false);
    expect(initial.loading).toBe(true);
    expect(initial.city).toBe(null);
    expect(initial.cityLoaded).toBe(false);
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
      read_cities.fulfilled({ cities: [{ _id: "1", city: "Bali", country: "Indonesia", photo: "https://example.com/bali.jpg" }] }, "req-2", { text: "" })
    );
    expect(done.loading).toBe(false);
    expect(done.cities).toHaveLength(1);
  });

  it("una ciudad inexistente queda en null y cargada", () => {
    const state = city_reducer(initial, read_city.fulfilled({ city: null }, "req-3", { id: "x" }));
    expect(state.city).toBe(null);
    expect(state.cityLoaded).toBe(true);
  });

  it("guarda la ciudad encontrada", () => {
    const state = city_reducer(
      initial,
      read_city.fulfilled({ city: { _id: "1", city: "Bali", country: "Indonesia", photo: "https://example.com/bali.jpg" } }, "req-4", { id: "1" })
    );
    expect(state.city?.city).toBe("Bali");
    expect(state.cityLoaded).toBe(true);
  });
});
