// @vitest-environment jsdom
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, screen } from "@testing-library/react";
import Carousel from "./Carousel";
import type { CarouselCity } from "../types/api";
import { renderWithProviders } from "../test-utils";

afterEach(cleanup);

const cities: CarouselCity[] = [
  { _id: "1", city: "Buenos Aires", photo: "https://example.com/1.jpg" },
  { _id: "2", city: "Bali", photo: "https://example.com/2.jpg" },
  { _id: "3", city: "Cairo", photo: "https://example.com/3.jpg" },
  { _id: "4", city: "Roma", photo: "https://example.com/4.jpg" },
  { _id: "5", city: "Tokio", photo: "https://example.com/5.jpg" },
  { _id: "6", city: "Sydney", photo: "https://example.com/6.jpg" },
];

describe("Carousel", () => {
  it("muestra 4 ciudades por página y navega con botones accesibles", () => {
    renderWithProviders(<Carousel data={cities} />);
    expect(screen.getByText("Buenos Aires")).toBeInTheDocument();
    expect(screen.getByText("Roma")).toBeInTheDocument();
    expect(screen.queryByText("Tokio")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Next cities" }));
    expect(screen.getByText("Tokio")).toBeInTheDocument();
    expect(screen.getByText("Sydney")).toBeInTheDocument();
    expect(screen.queryByText("Buenos Aires")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Previous cities" }));
    expect(screen.getByText("Buenos Aires")).toBeInTheDocument();
  });

  it("funciona con menos de 4 ciudades", () => {
    renderWithProviders(<Carousel data={cities.slice(0, 2)} />);
    expect(screen.getByText("Buenos Aires")).toBeInTheDocument();
    expect(screen.getByText("Bali")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next cities" }));
    expect(screen.getByText("Buenos Aires")).toBeInTheDocument();
  });
});
