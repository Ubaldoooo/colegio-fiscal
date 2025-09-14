"use client";

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';

const Carousel = () => {
  const [emblaRef] = useEmblaCarousel();

  const placeholderSlides = [
    { id: 1, color: 'bg-blue-300' },
    { id: 2, color: 'bg-green-300' },
    { id: 3, color: 'bg-yellow-300' },
    { id: 4, color: 'bg-purple-300' },
    { id: 5, color: 'bg-red-300' },
  ];

  return (
    <div className="embla" ref={emblaRef}>
      <div className="embla__container">
        {placeholderSlides.map((slide) => (
          <div className="embla__slide" key={slide.id}>
            <div className={`w-full h-64 md:h-96 flex items-center justify-center text-white text-4xl font-bold ${slide.color}`}>
              Slide {slide.id}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
