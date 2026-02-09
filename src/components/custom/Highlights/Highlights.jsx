import { Card, CardBody } from "@nextui-org/react";

const Highlights = ({ highlights }) => {
  return (
    <Card
      id="key-highlights"
      className="col-span-3 rounded-lg bg-white p-4 lg:mr-8"
    >
      <CardBody>
        <h2 className="mb-4 text-2xl font-bold">Key Highlights</h2>
        <ul className="space-y-2">
          {highlights.map((highlight, index) => (
            <li key={index} className="flex items-start">
              <span className="mr-2 text-green-500">•</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
};

export default Highlights;
