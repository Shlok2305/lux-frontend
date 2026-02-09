import "./FullScreenHero.css";
import { Button } from "@nextui-org/react";
import { MdOutlineFileDownload } from "react-icons/md";
import StarRating from "src/components/custom/StarRating";
import { useRef } from "react";

const FullScreenHero = ({ data, scrollToPackages, isEvent = false }) => {
  return (
    <div
      className="hero-container relative bg-cover bg-center"
      style={{ backgroundImage: `url(${data.image})` }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-evenly space-y-6 bg-black bg-opacity-50 p-4 text-white">
        <div className="mt-12 flex flex-col items-center justify-center space-y-2 md:mt-16 md:space-y-4">
          <p className="text-sm font-semibold uppercase md:text-base">
            {data.title}
          </p>
          <h1 className="text-center font-sans text-4xl font-bold uppercase md:text-7xl">
            {isEvent ? data.event_name : data.country}
          </h1>
          <p className="text-sm font-semibold md:text-base">LUXPERIENCES</p>
        </div>
        {isEvent && (
          <div className="flex flex-col justify-center space-x-2 space-y-2 md:flex-row md:space-y-0 md:p-6">
            <div className="space-x-2">
              <Button
                color="warning"
                className="text-white md:font-bold"
                onClick={scrollToPackages}
              >
                Buy tickets
              </Button>
              <Button
                color="warning"
                className="text-white md:font-bold"
                onClick={scrollToPackages}
              >
                Buy package
              </Button>
            </div>
            <Button
              color="warning"
              className="text-white md:font-bold"
              startContent={<MdOutlineFileDownload size={14} />}
            >
              Download Itinerary
            </Button>
          </div>
        )}
        <div className="rounded-lg bg-white bg-opacity-20 px-4 py-4 md:px-24 md:py-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-24">
            <div>
              <p className="text-xs font-semibold md:text-sm">BEST TIME</p>
              <p className="text-xs font-semibold uppercase md:text-sm">
                {data.bestTime}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold md:text-sm">IDEAL DURATION</p>
              <p className="text-xs font-semibold md:text-sm">
                {data.idealDuration}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold md:text-sm">STARTING FROM</p>
              <p className="text-xs font-semibold md:text-sm">{`₹${data.startingPrice}/person`}</p>
            </div>
            <StarRating
              title="CUSTOMER RATING"
              rating={data.customerRating}
              titleClassName="font-semibold text-xs md:text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FullScreenHero;
