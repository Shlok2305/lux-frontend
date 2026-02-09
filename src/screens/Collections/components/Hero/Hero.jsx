import "./Hero.css";

import React from "react";

const Hero = ({ packageData }) => {
  return (
    <div
      className="hero-container relative bg-cover bg-center"
      style={{ backgroundImage: `url(${packageData.image})` }}
    >
      <div className="absolute inset-0 flex flex-col justify-center space-y-2 bg-black bg-opacity-50 px-4 text-white md:space-y-4 md:px-24">
        <p className="text-sm font-semibold uppercase md:text-base">
          Collection
        </p>
        <h1 className="-ml-0.5 font-sans text-3xl font-bold uppercase md:-ml-1 md:text-5xl">
          {packageData.title}
        </h1>
      </div>
    </div>
  );
};

export default Hero;
