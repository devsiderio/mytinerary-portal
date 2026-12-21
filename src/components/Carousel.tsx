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
      role="region"
      aria-roledescription="carousel"
      aria-label="Popular destinations"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
      <div className="mt-6 flex items-center justify-center gap-4">
        <Arrow
          direction="M15.75 19.5L8.25 12l7.5-7.5"
          onClick={prevSlide}
          label="Previous cities"
          disabled={totalPages <= 1}
        />
        <p
          role="status"
          aria-live="polite"
          className="min-w-16 text-center text-sm font-medium text-ink-muted"
        >
          {currentPage + 1} / {totalPages}
        </p>
        <Arrow
          direction="M8.25 4.5l7.5 7.5-7.5 7.5"
          onClick={nextSlide}
          label="Next cities"
          disabled={totalPages <= 1}
        />
      </div>
    </div>
  );
}
