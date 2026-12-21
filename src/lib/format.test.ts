import { describe, expect, it } from "vitest";
import { formatDuration, formatPrice } from "./format";

describe("formatDuration", () => {
  it("muestra horas enteras en plural", () => {
    expect(formatDuration(120)).toBe("2 hours");
  });

  it("usa singular para una hora", () => {
    expect(formatDuration(90)).toBe("1 hour");
  });

  it("redondea hacia abajo los minutos sueltos", () => {
    expect(formatDuration(119)).toBe("1 hour");
  });

  it("maneja valores inválidos", () => {
    expect(formatDuration(undefined)).toBe("0 hours");
  });
});

describe("formatPrice", () => {
  it("redondea hacia arriba las libras", () => {
    expect(formatPrice(41)).toBe("2 pounds");
  });

  it("usa singular para una libra", () => {
    expect(formatPrice(40)).toBe("1 pound");
  });

  it("maneja valores inválidos", () => {
    expect(formatPrice("abc")).toBe("0 pounds");
  });
});
