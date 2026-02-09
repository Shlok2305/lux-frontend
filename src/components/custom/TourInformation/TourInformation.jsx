import { MdExpandLess, MdExpandMore } from "react-icons/md";
import { Card, CardBody } from "@nextui-org/react";
import { useState } from "react";

const TourInformation = ({ tourInformation }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card id="tour-information" className="mb-8 rounded-lg bg-white p-4">
      <CardBody>
        <h2 className="mb-4 text-2xl font-bold">Tour Information</h2>
        <p className="mb-4">{tourInformation.mainText}</p>
        {expanded && <p className="mb-4">{tourInformation.subText}</p>}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center text-blue-600"
        >
          {expanded ? "Read Less" : "Read More"}
          {expanded ? (
            <MdExpandLess className="pt-1" />
          ) : (
            <MdExpandMore className="pt-1" />
          )}
        </button>
      </CardBody>
    </Card>
  );
};

export default TourInformation;
