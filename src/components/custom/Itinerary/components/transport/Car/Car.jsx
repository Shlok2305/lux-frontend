import "./Car.css";

import { LuCar, LuTimerReset } from "react-icons/lu";

import React from "react";

const Car = ({ data }) => {
  const style = {
    marginRight: "5px",
    fontSize: "20px",
  };

  const style3 = {
    fontSize: "30px",
    color: "#FFFFFF",
  };

  return (
    <div className="car-wrapper my-10">
      <div className="car-heading">Cab</div>
      <div className="car-departure">
        <LuCar style={style3} />
      </div>
      <div className="car-journey">
        <div className="car-journey-from font-weight-500">{data.departure}</div>
        <div className="car-journey-rule"></div>
        <div className="car-journey-to font-weight-500">{data.arrival}</div>
      </div>
      <div className="car-description">
        <div className="car-baggage-cabin">
          <span className="flex items-center text-sm text-gray-900">
            <LuTimerReset style={style} />
            {data.duration}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Car;
