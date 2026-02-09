import { useState, useRef, useEffect } from "react";
import { Accordion, AccordionItem, Chip } from "@nextui-org/react";
import {
  MdBeachAccess,
  MdDirectionsBoat,
  MdDirectionsWalk,
  MdExpandMore,
  MdFlight,
  MdHotel,
  MdLocalTaxi,
  MdSchedule,
} from "react-icons/md";
import defaultHotelImage from "/absolute-villa.jpg";

const HotelItem = ({ title, subtitle, duration, details, tags, imageUrl }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      // Check if the content height exceeds 3 lines (line-height: 1.5rem * 3)
      const isTextTruncated =
        textRef.current.scrollHeight > textRef.current.clientHeight;
      setIsTruncated(isTextTruncated);
    }
  }, [details]);

  return (
    <div className="mb-4 flex items-start rounded-lg bg-white p-4">
      <div className="mr-4 h-32 w-32 shrink-0 overflow-hidden rounded-lg">
        <img
          src={imageUrl || defaultHotelImage}
          alt={title}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex-grow">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-gray-600">{subtitle}</p>
          </div>
          {duration && (
            <div className="flex items-center text-sm text-gray-600">
              <MdSchedule className="mr-1" />
              <p className="whitespace-nowrap">{duration}</p>
            </div>
          )}
        </div>
        {details && (
          <div className="relative">
            <p
              ref={textRef}
              className={`mt-2 text-sm leading-6 ${!isExpanded ? "line-clamp-3 max-h-[4.5rem]" : ""}`}
            >
              {details}
            </p>
            {isTruncated && (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-1 text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                {isExpanded ? "Show Less" : "Read More"}
              </button>
            )}
          </div>
        )}
        {tags && (
          <div className="mt-2 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="rounded bg-gray-200 px-2 py-1 text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const ActivityItem = ({
  icon: Icon,
  title,
  subtitle,
  duration,
  details,
  tags,
}) => (
  <div className="mb-4 flex items-start rounded-lg bg-white p-4">
    <div className="mr-4 rounded-lg bg-blue-900 p-2">
      <Icon className="text-xl text-white" />
    </div>
    <div className="flex-grow">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm text-gray-600">{subtitle}</p>
      {details && <p className="mt-2 text-sm">{details}</p>}
      {tags && (
        <div className="mt-2 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span key={index} className="rounded bg-gray-200 px-2 py-1 text-xs">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
    {duration && (
      <div className="flex items-center text-sm text-gray-600">
        <MdSchedule className="mr-1" />
        <p className="whitespace-nowrap">{duration}</p>
      </div>
    )}
  </div>
);

const getIconForTravelType = (travelType) => {
  switch (travelType) {
    case "FLIGHT":
      return MdFlight;
    case "ACTIVITY":
      return MdDirectionsWalk;
    case "BOAT":
      return MdDirectionsBoat;
    case "CAB":
      return MdLocalTaxi;
    case "LEISURE":
      return MdBeachAccess;
    default:
      return MdDirectionsWalk;
  }
};

const Itinerary = ({ itineraryData, scrollToExclusions }) => {
  const [activeFilter, setActiveFilter] = useState(null);

  // Fixed count calculations
  const getTotalCount = (type) => {
    if (Array.isArray(type)) {
      return Object.values(itineraryData)
        .flatMap((day) => day.travel)
        .filter((item) => type.includes(item.travelType)).length;
    }
    return Object.values(itineraryData)
      .flatMap((day) => day.travel)
      .filter((item) => item.travelType === type).length;
  };

  const totalFlights = getTotalCount("FLIGHT");
  const totalHotels = getTotalCount("HOTEL");
  const totalActivities = getTotalCount("ACTIVITY");
  const totalTransfers = getTotalCount(["CAB", "BOAT"]);

  const filterTypes = {
    FLIGHT: ["FLIGHT"],
    HOTEL: ["HOTEL"],
    ACTIVITY: ["ACTIVITY"],
    TRANSFER: ["CAB", "BOAT"],
  };

  const filteredItineraryData = Object.entries(itineraryData).reduce(
    (acc, [day, data]) => {
      if (!activeFilter) {
        return { ...acc, [day]: data };
      }

      const filteredTravel = data.travel.filter((item) =>
        filterTypes[activeFilter].includes(item.travelType),
      );

      if (filteredTravel.length > 0) {
        return {
          ...acc,
          [day]: {
            ...data,
            travel: filteredTravel,
          },
        };
      }

      return acc;
    },
    {},
  );

  const handleChipClick = (filterType) => {
    setActiveFilter(activeFilter === filterType ? null : filterType);
  };

  return (
    <div id="itinerary" className="mx-auto max-w-4xl">
      <div className="mb-4 flex flex-wrap justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Chip
            variant={activeFilter === null ? "solid" : "faded"}
            className="cursor-pointer"
            onClick={() => handleChipClick(null)}
          >
            All
          </Chip>
          {totalFlights > 0 && (
            <Chip
              startContent={<MdFlight className="ml-1" />}
              variant={activeFilter === "FLIGHT" ? "solid" : "faded"}
              className="cursor-pointer"
              onClick={() => handleChipClick("FLIGHT")}
            >
              {`${totalFlights} ${totalFlights === 1 ? "Flight" : "Flights"}`}
            </Chip>
          )}
          {totalHotels > 0 && (
            <Chip
              startContent={<MdHotel className="ml-1" />}
              variant={activeFilter === "HOTEL" ? "solid" : "faded"}
              className="cursor-pointer"
              onClick={() => handleChipClick("HOTEL")}
            >
              {`${totalHotels} ${totalHotels === 1 ? "Hotel" : "Hotels"}`}
            </Chip>
          )}
          {totalTransfers > 0 && (
            <Chip
              startContent={<MdLocalTaxi className="ml-1" />}
              variant={activeFilter === "TRANSFER" ? "solid" : "faded"}
              className="cursor-pointer"
              onClick={() => handleChipClick("TRANSFER")}
            >
              {`${totalTransfers} ${totalTransfers === 1 ? "Transfer" : "Transfers"}`}
            </Chip>
          )}
          {totalActivities > 0 && (
            <Chip
              startContent={<MdDirectionsWalk className="ml-1" />}
              variant={activeFilter === "ACTIVITY" ? "solid" : "faded"}
              className="cursor-pointer"
              onClick={() => handleChipClick("ACTIVITY")}
            >
              {`${totalActivities} ${totalActivities === 1 ? "Activity" : "Activities"}`}
            </Chip>
          )}
        </div>
        <button
          className="text-blue-600 underline"
          onClick={scrollToExclusions}
        >
          View Exclusions
        </button>
      </div>

      <Accordion
        className="px-0"
        variant="splitted"
        defaultExpandedKeys={["0"]}
      >
        {Object.entries(filteredItineraryData).map(([day, data], index) => (
          <AccordionItem
            key={index}
            title={`${day}`}
            subtitle={`${data.title}`}
            indicator={MdExpandMore}
          >
            <div className="space-y-4">
              {data.travel.map((item, itemIndex) => {
                if (item.travelType === "HOTEL") {
                  return (
                    <HotelItem
                      key={itemIndex}
                      title={item.heading || "Hotel Stay"}
                      subtitle={item.location}
                      duration={item.duration}
                      details={item.shortDescription || item.description}
                      imageUrl={item.imageUrl}
                      tags={[
                        ...(item.inclusions || []),
                        ...(item.tags || []),
                        ...(item.distanceFromAttraction
                          ? [item.distanceFromAttraction]
                          : []),
                        ...(item.checkInTime
                          ? [`Check-in: ${item.checkInTime}`]
                          : []),
                        ...(item.isCheckOut ? ["Check-out"] : []),
                      ]}
                    />
                  );
                }

                return (
                  <ActivityItem
                    key={itemIndex}
                    icon={getIconForTravelType(item.travelType)}
                    title={item.heading || item.travelType}
                    subtitle={
                      item.departure
                        ? `${item.departure} to ${item.arrival}`
                        : item.location
                    }
                    duration={item.duration}
                    details={item.shortDescription || item.description}
                    tags={[
                      ...(item.inclusions || []),
                      ...(item.tags || []),
                      ...(item.distanceFromAttraction
                        ? [item.distanceFromAttraction]
                        : []),
                    ]}
                  />
                );
              })}
            </div>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};

export default Itinerary;
