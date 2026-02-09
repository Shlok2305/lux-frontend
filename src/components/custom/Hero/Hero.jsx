import {
  MdArrowForward,
  MdFlight,
  MdHotel,
  MdLocalActivity,
  MdLocationCity,
  MdTransferWithinAStation,
} from "react-icons/md";

import FeedbackCarousel from "../Carousel";
import ImageCard from "src/components/custom/ImageCard";
import StarRating from "src/components/custom/StarRating";

const iconMap = {
  Flights: MdFlight,
  Hotels: MdHotel,
  Cities: MdLocationCity,
  Transfers: MdTransferWithinAStation,
  Activities: MdLocalActivity,
};

const TripDetail = ({ icon: Icon, text }) => (
  <div className="flex flex-col items-center px-2">
    <Icon className="text-2xl" />
    <span className="text-xs">{text}</span>
  </div>
);

const Hero = ({ heroData }) => {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-3">
        <div className="flex h-full gap-4 overflow-x-auto md:grid md:grid-cols-7 lg:overflow-x-visible">
          <div className="h-full w-full min-w-[280px] flex-shrink-0 md:col-span-4 md:w-auto">
            <ImageCard
              image={heroData.packageImages.heroImage.image}
              altText={heroData.packageImages.heroImage.title}
              content={
                <div className="flex items-center justify-between text-white">
                  <span className="text-lg font-semibold">
                    {heroData.packageImages.heroImage.title}
                  </span>
                  <MdArrowForward />
                </div>
              }
            />
          </div>
          <div className="flex h-full flex-col gap-4 md:col-span-3 md:grid">
            <div className="w-full min-w-[280px] flex-shrink-0 md:w-auto">
              <ImageCard
                image={heroData.packageImages.robinImage.image}
                altText={heroData.packageImages.robinImage.title}
                content={
                  <div className="flex items-center justify-between text-white">
                    <span className="text-lg font-semibold">
                      {heroData.packageImages.robinImage.title}
                    </span>
                    <MdArrowForward />
                  </div>
                }
              />
            </div>
            <div className="w-full min-w-[280px] flex-shrink-0 md:w-auto">
              <ImageCard
                image={heroData.packageImages.alfredImage.image}
                altText={heroData.packageImages.alfredImage.title}
                content={
                  <div className="flex items-center justify-between text-white">
                    <span className="text-lg font-semibold">
                      {heroData.packageImages.alfredImage.title}
                    </span>
                    <MdArrowForward />
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-rows-9 space-y-4 lg:col-span-2">
        <div className="row-span-2 grid grid-cols-5 gap-4">
          <div className="col-span-2 content-center rounded-lg bg-gray-100 p-6">
            <h3 className="text-gray-600">Happy Guests</h3>
            <p className="text-2xl font-bold">{heroData.happyGuests}</p>
          </div>
          <div className="col-span-3 content-center rounded-lg bg-gray-100 p-6">
            <StarRating
              title="Customer Rating"
              rating={heroData.customerRating}
              titleClassName="mb-1.5"
            />
          </div>
        </div>
        <div className="row-span-3 flex items-center justify-around rounded-lg bg-gray-100 p-4">
          {Object.entries(heroData.travelMeta).map(([key, value]) => {
            const Icon = iconMap[key];
            return (
              <TripDetail key={key} icon={Icon} text={`${value} ${key}`} />
            );
          })}
        </div>
        <div className="row-span-4 grid">
          <FeedbackCarousel reviews={heroData.packageReviews} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
