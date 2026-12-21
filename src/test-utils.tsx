import type { ReactElement } from "react";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { render } from "@testing-library/react";
import city_reducer from "./store/reducers/cities";
import itinerary_reducer from "./store/reducers/itineraries";
import user_reducer from "./store/reducers/users";

export function createTestStore() {
  return configureStore({
    reducer: {
      cities: city_reducer,
      itineraries: itinerary_reducer,
      users: user_reducer,
    },
  });
}

interface RenderOptions {
  route?: string;
}

export function renderWithProviders(
  ui: ReactElement,
  { route = "/" }: RenderOptions = {}
) {
  const store = createTestStore();
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>
    ),
  };
}
