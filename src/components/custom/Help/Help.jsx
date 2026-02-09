import { Button } from "@nextui-org/react";
import { MdArrowForward } from "react-icons/md";
import React from "react";

const Help = () => {
  return (
    <div className="container h-fit rounded-lg bg-white p-4 shadow-md md:p-8">
      <h2 className="mb-4 text-xl font-bold md:text-2xl">
        Not what you are looking for?
      </h2>
      <p className="mb-4 text-sm text-gray-700 md:text-base">
        LuxPackers empowers users to curate customised holidays. The unique
        itinerary building platform considers factors like a traveller's
        interests, trip duration, and budget to deliver the brand promise of
        'Craft Your Holiday, Your Way', completely online.
      </p>
      <Button
        as="a"
        href="https://wa.me/917982471691"
        target="_blank"
        className="w-full rounded-3xl md:w-auto"
        variant="bordered"
        endContent={<MdArrowForward className="mt-1" />}
      >
        Plan My Trip Now
      </Button>
    </div>
  );
};

export default Help;
