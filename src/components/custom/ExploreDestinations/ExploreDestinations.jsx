import "swiper/css";
import "swiper/css/navigation";
import "./ExploreDestinations.css";

import { IoIosArrowDropleft, IoIosArrowDropright } from "react-icons/io";
import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import ImageCard from "../ImageCard";
import { Navigation } from "swiper/modules";
import goaExplore from "/goa-explore.png";
import kashmirExplore from "/kashmir-explore.png";
import keralaExplore from "/kerala-explore.png";
import ladakhExplore from "/ladakh-explore.png";
import maldivesExplore from "/maldives-explore.png";
import thailandExplore from "/thailand-explore.png";

const destinations = [
  {
    name: "Bali Komodo",
    price: "₹16,999/person",
    image: goaExplore,
    route: "/countries/bali/bali-komodo",
  },
  {
    name: "Best of Bali",
    price: "₹16,999/person",
    image: keralaExplore,
    route: "/countries/bali/bali-group",
  },
  {
    name: "Thailand",
    price: "₹39,999/person",
    image: thailandExplore,
  },
  {
    name: "Kashmir",
    price: "₹50,999/person",
    image: kashmirExplore,
  },
  {
    name: "Maldives",
    price: "₹1,02,999/person",
    image: maldivesExplore,
  },
  {
    name: "Ladakh",
    price: "₹23,999/person",
    image: ladakhExplore,
  },
];

const ExploreDestinations = ({ title = "Explore More Destinations" }) => {
  const swiperRef = useRef(null);
  const isHome = window.location.pathname === "/";
  const textColor = isHome ? "text-white" : "text-black";

  return (
    <div className="container mx-auto px-6 py-8">
      <h2 className={`${textColor} mb-6 text-2xl font-bold`}>{title}</h2>
      <div className="relative">
        <Swiper
          ref={swiperRef}
          modules={[Navigation]}
          slidesPerView="auto"
          spaceBetween={16}
          style={{
            width: "100%",
            height: "400px",
          }}
        >
          {destinations.map((destination, index) => (
            <SwiperSlide
              key={index}
              className="cursor-pointer"
              onClick={() => {
                if (destination.route) {
                  window.location.href = destination.route;
                }
              }}
              style={{
                width: "250px",
                height: "350px",
              }}
            >
              <ImageCard
                image={destination.image}
                altText={destination.name}
                content={
                  <div className="flex flex-col justify-between px-2 text-white">
                    <span className="text-base font-semibold">
                      {destination.name}
                    </span>
                    <span className="text-base font-semibold">
                      {destination.price}
                    </span>
                  </div>
                }
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default ExploreDestinations;
