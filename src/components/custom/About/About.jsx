import { MdExpandLess, MdExpandMore } from "react-icons/md";
import React, { useState } from "react";

const About = ({ packageData }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg bg-white p-4 shadow-md md:p-8">
      <div className="container mx-auto">
        <h2 className="mb-4 text-xl font-bold md:text-2xl">
          About {packageData.country}
        </h2>
        <p className="mb-4 text-gray-700">{packageData.aboutCountry.main}</p>
        {expanded && (
          <p className="mb-4 text-gray-700">{packageData.aboutCountry.more}</p>
        )}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center font-semibold text-orange-500"
        >
          {expanded ? "Read Less" : "Read More"}
          {expanded ? (
            <MdExpandLess className="pt-1" />
          ) : (
            <MdExpandMore className="pt-1" />
          )}
        </button>
      </div>
    </div>
  );
};

export default About;
