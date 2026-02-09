import { MdArrowBack, MdArrowForward } from "react-icons/md";
import React, { useCallback, useEffect, useState } from "react";

const FeedbackCarousel = ({ reviews }) => {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const totalSlides = reviews.length + 2;

  const goToSlide = useCallback((index) => {
    setIsTransitioning(true);
    setCurrentIndex(index);
  }, []);

  const nextSlide = () => {
    goToSlide((currentIndex + 1) % totalSlides);
  };

  const prevSlide = () => {
    goToSlide((currentIndex - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (isTransitioning) {
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        if (currentIndex === 0) {
          setCurrentIndex(reviews.length);
        } else if (currentIndex === reviews.length + 1) {
          setCurrentIndex(1);
        }
      }, 500); // This should match the CSS transition duration
      return () => clearTimeout(timer);
    }
  }, [currentIndex, isTransitioning, reviews.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const getSlides = () => {
    const slides = [
      { ...reviews[reviews.length - 1], key: "last" },
      ...reviews.map((feedback, index) => ({ ...feedback, key: index })),
      { ...reviews[0], key: "first" },
    ];
    return slides;
  };

  return (
    <div className="relative flex h-full flex-col justify-between space-y-2 overflow-hidden rounded-lg bg-gray-100 bg-[url('/feedback-bg.svg')] bg-cover bg-no-repeat p-4">
      <div className="relative flex-grow overflow-hidden py-4">
        <div
          className={`flex transition-transform duration-500 ease-in-out ${
            isTransitioning ? "" : "transition-none"
          }`}
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {getSlides().map((slide, index) => (
            <div
              key={slide.key}
              className="w-full flex-shrink-0 text-wrap px-4"
            >
              <p className="line-clamp-3 overflow-hidden font-semibold">
                {slide.text}
              </p>
              <p className="pt-2 text-sm font-medium text-gray-600">
                ~ {slide.author}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          className="text-blue-500 hover:text-blue-700"
          disabled={isTransitioning}
        >
          <MdArrowBack size={24} />
        </button>
        <div className="flex justify-center space-x-1">
          {reviews.map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === (currentIndex - 1 + reviews.length) % reviews.length
                  ? "bg-blue-500"
                  : "bg-gray-300"
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextSlide}
          className="text-blue-500 hover:text-blue-700"
          disabled={isTransitioning}
        >
          <MdArrowForward size={24} />
        </button>
      </div>
    </div>
  );
};

export default FeedbackCarousel;
