import "./Hero.css";

import StarRating from "src/components/custom/StarRating";

const Hero = ({ countryData }) => {
  return (
    <div
      className="hero-container relative bg-cover bg-center"
      style={{ backgroundImage: `url(${countryData.image})` }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-50 p-4 text-white">
        <div className="mt-12 flex flex-col items-center justify-center space-y-2 md:mt-24 md:space-y-4">
          <p className="text-sm font-semibold uppercase md:text-base">
            {countryData.title}
          </p>
          <h1 className="text-center font-sans text-4xl font-bold uppercase md:text-7xl">
            {countryData.country}
          </h1>
          <p className="text-sm font-semibold md:text-base">HOLIDAY PACKAGES</p>
        </div>
        <div className="mt-12 rounded-lg bg-white bg-opacity-20 px-4 py-4 md:mt-24 md:px-24 md:py-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-24">
            <div>
              <p className="text-xs font-semibold md:text-sm">BEST TIME</p>
              <p className="text-xs font-semibold uppercase md:text-sm">
                {countryData.bestTime}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold md:text-sm">IDEAL DURATION</p>
              <p className="text-xs font-semibold md:text-sm">
                {countryData.idealDuration}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold md:text-sm">STARTING FROM</p>
              <p className="text-xs font-semibold md:text-sm">{`₹${countryData.startingPrice}/person`}</p>
            </div>
            <StarRating
              title="CUSTOMER RATING"
              rating={4.2}
              titleClassName="font-semibold mb-1 text-xs md:text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
