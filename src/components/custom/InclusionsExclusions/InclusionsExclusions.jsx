import { forwardRef } from "react";

import { Chip, Card, CardBody } from "@nextui-org/react";

const InclusionsExclusions = forwardRef(({ inclusionsExclusions }, ref) => {
  return (
    <div
      ref={ref}
      id="inclusions-and-exclusions"
      className="col-span-2 scroll-m-20"
    >
      <Card className="mb-6 rounded-lg bg-white p-4">
        <CardBody>
          <h2 className="mb-4 text-2xl font-bold">Inclusions</h2>
          <div className="flex flex-wrap">
            {inclusionsExclusions.inclusions.map((item, index) => (
              <Chip className="mb-2 mr-2" key={index} variant="bordered">
                {item}
              </Chip>
            ))}
          </div>
        </CardBody>
      </Card>
      <Card className="mb-6 rounded-lg bg-white p-4">
        <CardBody>
          <h2 className="mb-4 text-2xl font-bold">Exclusions</h2>
          <div className="flex flex-wrap">
            {inclusionsExclusions.exclusions.map((item, index) => (
              <Chip className="mb-2 mr-2" key={index} variant="bordered">
                {item}
              </Chip>
            ))}
          </div>
        </CardBody>
      </Card>
    </div>
  );
});

InclusionsExclusions.displayName = "InclusionsExclusions";

export default InclusionsExclusions;
