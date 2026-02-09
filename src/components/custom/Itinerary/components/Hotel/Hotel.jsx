import "./Hotel.css";

import {
  CalendarDaysIcon,
  CreditCardIcon,
  GlobeAsiaAustraliaIcon,
  MapPinIcon,
  MinusIcon,
  PlusIcon,
  UserCircleIcon,
} from "@heroicons/react/20/solid";
import React, { useState } from "react";

const Hotel = ({
  departure,
  data,
  key,
  arrival,
  description,
  tooltip,
  toggle,
}) => {
  const [isReadMore, setIsReadMore] = useState(false);
  const limitCharLength = 300;
  const handleReadMore = () => {
    setIsReadMore(!isReadMore);
  };
  const style = {
    fontSize: "18px",
  };

  const style2 = {
    fontSize: "15px",
    color: "#111a84",
  };

  const style3 = {
    fontSize: "30px",
    color: "#FFFFFF",
  };

  return (
    <div className="card-container my-10" key={data.id}>
      <div className="card-container-heading font-weight-400">
        {data.isCheckIn
          ? `Check in @ ${data.checkInTime}`
          : `Check out from ${data.checkHotel}`}
      </div>
      {data.isCheckIn ? (
        <div>
          <div className="float-right overflow-hidden rounded-md">
            <img
              src={data.heroImageSrc}
              className="hotel-img-width rounded-md object-cover transition-all duration-300 ease-in hover:scale-x-110 hover:scale-y-110"
            />
          </div>
          <div>
            <h4 className="mb-2 text-2xl font-medium">{data.heading}</h4>
            <div className="flex gap-x-2">
              <dt className="flex-none">
                <span className="sr-only">{data.location}</span>
                <MapPinIcon
                  aria-hidden="true"
                  className="h-6 w-5 text-sky-800"
                />
              </dt>
              <dd className="text-sm leading-6">{data.location}</dd>
            </div>
            <div className="flex gap-x-2">
              <dt className="flex-none">
                <span className="sr-only">{data.duration}</span>
                <CalendarDaysIcon
                  aria-hidden="true"
                  className="h-6 w-5 text-sky-800"
                />
              </dt>
              <dd className="text-sm leading-6">{data.duration}</dd>
            </div>
            <div className="mb-2 flex gap-x-2">
              <dt className="flex-none">
                <span className="sr-only">{data.distanceFromAttraction}</span>
                <GlobeAsiaAustraliaIcon
                  aria-hidden="true"
                  className="h-6 w-5 text-sky-800"
                />
              </dt>
              <dd className="text-sm font-normal leading-6">
                {data.distanceFromAttraction}
              </dd>
            </div>
            <p className="text-md font-normal">
              {isReadMore
                ? data.shortDescription
                : `${data.shortDescription.slice(0, limitCharLength)}... `}
              {data.shortDescription.length > limitCharLength ? (
                <span
                  className="cursor-pointer text-blue-500"
                  onClick={handleReadMore}
                >
                  {isReadMore ? " Read less!" : "Read more!"}
                </span>
              ) : null}
            </p>
          </div>
          <div className="mt-10 flex w-full flex-col lg:flex-row">
            <div className="card grid flex-grow place-items-start border border-green-500 p-4">
              <ul className="list-inside list-disc">
                {data.inclusions.map((inclusion, index) => (
                  <li key={index}>
                    <span className="text-sm leading-6">{inclusion}</span>
                  </li>
                ))}
              </ul>
            </div>
            {data.exclusions.length > 0 ? (
              <>
                <div className="divider lg:divider-horizontal"></div>
                <div className="card flex-grow place-items-start border border-red-500 p-4">
                  {data.exclusions.map((exclusion, index) => (
                    <div key={index} className="flex gap-x-2">
                      <dt className="flex items-center">
                        <span className="sr-only">{exclusion}</span>
                        <MinusIcon
                          aria-hidden="true"
                          className="h-5 w-4 text-red-800"
                        />
                      </dt>
                      <dd className="text-sm leading-6">{exclusion}</dd>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default Hotel;
