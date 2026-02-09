import "./Boat.css";

import { LuSailboat, LuTimerReset } from "react-icons/lu";

import React from "react";

const Boat = ({ data }) => {
  const style = {
    marginRight: "5px",
    fontSize: "20px",
  };

  const style3 = {
    fontSize: "30px",
    color: "#FFFFFF",
  };

  return (
    <div className="boat-wrapper my-10">
      <div className="boat-heading">SpeedBoat</div>
      <div className="boat-departure">
        <LuSailboat style={style3} />
      </div>
      <div className="boat-journey">
        <div className="boat-journey-from font-weight-500">
          {data.departure}
        </div>
        <div className="boat-journey-rule"></div>
        <div className="boat-journey-to font-weight-500">{data.arrival}</div>
      </div>
      <div className="boat-description">
        <div className="boat-baggage-cabin">
          <span className="flex items-center text-sm text-gray-900">
            <LuTimerReset style={style} />
            {data.duration}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Boat;
