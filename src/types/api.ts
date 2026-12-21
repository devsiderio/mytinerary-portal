export interface ApiResponse<T> {
  success: boolean;
  message: string;
  response: T;
}

export interface Author {
  _id?: string;
  name: string;
  photo?: string;
}

export interface City {
  _id: string;
  city: string;
  country: string;
  photo: string;
  description?: string;
  smalldescription?: string;
  admin_id?: string | Author;
}

export interface CarouselCity {
  _id: string;
  city: string;
  photo: string;
}

export interface CarouselPayload {
  success: boolean;
  message: string;
  data_carousel: CarouselCity[];
  count: number;
}

export interface ItineraryCity {
  _id: string;
  city: string;
  photo: string;
  admin_id?: Author | null;
}

export interface Itinerary {
  _id: string;
  name: string;
  photo: string;
  price: number;
  duration: number;
  tags: string[];
  city_id?: ItineraryCity | string | null;
}

export interface Activity {
  _id: string;
  name: string;
  photo: string;
  itinerary_id?:
    | string
    | {
        _id: string;
        name: string;
        photo: string;
      };
}

export interface User {
  _id?: string;
  name: string;
  lastName?: string;
  mail?: string;
  country?: string;
  photo?: string;
  role?: "user" | "admin";
}

export interface SigninPayload {
  token: string;
  user: User;
}

export interface AuthSession {
  user: User | null;
  token: string;
}

export interface SigninResult extends AuthSession {
  messages: string[];
}
