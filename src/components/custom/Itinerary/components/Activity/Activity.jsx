import "./Activity.css";

import React, { useState } from "react";

const Flight = ({ data }) => {
  const [isReadMore, setIsReadMore] = useState(false);
  const limitCharLength = 520;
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
    <div className="activity-card-container my-10" key={data.id}>
      <div className="activity-card-container-heading font-weight-400">
        Activity
      </div>
      <div>
        <div className="float-right overflow-hidden rounded-md">
          <img
            src={data.heroImageSrc}
            className="activity-card-img-width rounded-md object-cover transition-all duration-300 ease-in hover:scale-x-110 hover:scale-y-110"
          />
        </div>
        <div>
          <h4 className="mb-2 text-2xl font-medium">{data.heading}</h4>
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
      </div>
    </div>
  );
};

export default Flight;
