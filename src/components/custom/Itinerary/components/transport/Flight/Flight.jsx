import "./Flight.css";

import { FaBagShopping, FaPlane, FaSuitcaseRolling } from "react-icons/fa6";

import React from "react";

const Flight = ({ data }) => {
  const style = {
    marginRight: "5px",
  };

  const style3 = {
    fontSize: "30px",
    color: "#FFFFFF",
  };

  return (
    <div className="flight-wrapper my-10">
      <div className="flight-heading">Flight</div>
      <div className="flight-departure">
        <FaPlane style={style3} />
      </div>
      <div className="flight-journey">
        <div className="flight-journey-from font-weight-500">
          {data.departure}
        </div>
        <div className="flight-journey-rule"></div>
        <div className="flight-journey-to font-weight-500">{data.arrival}</div>
      </div>
      <div className="flight-description">
        <div className="text-md mb-2 font-medium">Baggage</div>
        <div className="flight-baggage">
          <div className="flight-baggage-cabin">
            <span className="flex items-center text-sm text-gray-900">
              <FaBagShopping style={style} />
              Cabin:
            </span>
            <span className="flex items-center text-sm text-gray-600">
              {data.cabinBaggage}
            </span>
          </div>
          <div className="flight-baggage-checkin">
            <span className="flex items-center text-sm text-gray-900">
              <FaSuitcaseRolling style={style} />
              Check-in:
            </span>
            <span className="font-gray-600 flex items-center text-sm">
              {data.checkInBaggage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flight;
