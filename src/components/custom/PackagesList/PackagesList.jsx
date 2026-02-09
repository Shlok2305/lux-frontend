import { Button } from "@nextui-org/react";
import { Chip } from "@nextui-org/chip";
import { useNavigate } from "react-router-dom";

import ImageCard from "../ImageCard";
import StarRating from "../StarRating";
import PropTypes from "prop-types";

const PackageCard = ({ packageData }) => {
  const navigate = useNavigate();
  const packageMetaData = packageData.meta_data;
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md md:flex-row">
      <div className="w-full md:w-1/2">
        <ImageCard
          image={packageMetaData.image}
          altText={packageMetaData.name}
          content={
            <div className="flex flex-col justify-between px-2 text-white">
              <StarRating
                rating={packageMetaData.rating}
                titleClassName="mb-1.5"
              />
              <span className="text-base font-semibold">{`${packageMetaData.tripCount} trips`}</span>
            </div>
          }
          disabled={packageMetaData.soldOut}
          isZoomed={false}
        />
      </div>
      <div className="w-full p-4 md:w-1/2 md:p-6">
        <h2 className="mb-2 text-xl font-bold md:text-2xl">
          {packageMetaData.name}
        </h2>
        <div className="mb-2 flex flex-wrap gap-2">
          {packageMetaData.inclusions.map((inclusion, index) => (
            <Chip key={index} variant="bordered">
              {inclusion}
            </Chip>
          ))}
        </div>
        <div>
          <p className="line-clamp-3 overflow-hidden text-sm md:text-base">
            {packageMetaData.description}
          </p>
        </div>
        <div className="mt-4 flex flex-col justify-between md:flex-row md:items-center">
          <div className="mb-2 ml-2 flex flex-col md:mb-0">
            <span className="text-xl font-bold md:text-2xl">
              ₹{packageMetaData.price.toLocaleString()}
            </span>
            <span className="text-xs text-gray-600 md:text-sm">per person</span>
          </div>
          <Button
            onPress={() => {
              navigate(packageData.sub_route);
              window.scrollTo(0, 0);
            }}
            className="w-full rounded-3xl bg-orange-500 px-6 py-2 text-white transition-colors hover:bg-orange-600 md:ml-2 md:w-auto"
            isDisabled={packageMetaData.soldOut}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
};

const PackagesList = ({ packages }) => {
  if (!packages || packages.length === 0) {
    return (
      <div className="container col-span-2">
        <div className="flex h-48 flex-col items-center justify-center rounded-2xl bg-white shadow-md">
          <h2 className="text-xl font-bold text-gray-800">Coming soon</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="container col-span-2 space-y-8">
      {packages.map((pkg, index) => (
        <PackageCard key={index} packageData={pkg} />
      ))}
    </div>
  );
};

const packageDataShape = {
  sub_route: PropTypes.string.isRequired,
  meta_data: PropTypes.shape({
    image: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    tripCount: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    inclusions: PropTypes.arrayOf(PropTypes.string).isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.string.isRequired,
  }).isRequired,
};

PackageCard.propTypes = {
  packageData: PropTypes.shape(packageDataShape).isRequired,
};

PackagesList.propTypes = {
  packages: PropTypes.arrayOf(PropTypes.shape(packageDataShape)),
};

export default PackagesList;
