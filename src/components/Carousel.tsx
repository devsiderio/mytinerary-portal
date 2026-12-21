import { useState } from "react";
import Arrow from "./Arrow";
import CardPolaroid from "./CardPolaroid";
import type { CarouselCity } from "../types/api";

const PER_PAGE = 4;

interface CarouselProps {
  data: CarouselCity[];
}

export default function Carousel({ data }: CarouselProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.max(1, Math.ceil(data.length / PER_PAGE));
  const currentPage = ((page % totalPages) + totalPages) % totalPages;
  const start = currentPage * PER_PAGE;
  const visible = data.slice(start, start + PER_PAGE);

  const nextSlide = () => setPage((value) => (value + 1) % totalPages);
  const prevSlide = () => setPage((value) => (value - 1 + totalPages) % totalPages);

  return (
    <div
      className="flex justify-center items-center"
      role="region"
      aria-roledescription="carousel"
      aria-label="Popular cities"
    >
      <Arrow
        direction="M15.75 19.5L8.25 12l7.5-7.5"
        onClick={prevSlide}
        label="Previous cities"
      />
      <div
        className="flex w-11/12 flex-wrap justify-center text-center mt-5"
        aria-live="polite"
      >
        {visible.map((each) => (
          <CardPolaroid
            key={each._id}
            src={each.photo}
            alt={each.city}
            text={each.city}
            id={each._id}
          />
        ))}
      </div>
      <Arrow
        direction="M8.25 4.5l7.5 7.5-7.5 7.5"
        onClick={nextSlide}
        label="Next cities"
      />
    </div>
  );
}
