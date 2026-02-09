import { Button, Chip } from "@nextui-org/react";
import { IoLogoWhatsapp } from "react-icons/io5";
import React from "react";

const FilterBar = ({ filters }) => {
  return (
    <div className="flex flex-col items-center justify-between space-y-4 bg-white px-4 py-4 md:flex-row md:space-y-0 md:px-24">
      <div className="flex flex-wrap justify-center gap-2 md:justify-start md:space-x-4">
        {filters.map((filter, index) => (
          <Chip
            key={index}
            startContent={
              filter.icon && <filter.icon className="mr-1 mt-0.5" size={16} />
            }
            className="p-2 md:p-4"
            variant="bordered"
          >
            {filter.filterName}
          </Chip>
        ))}
      </div>
      <Button
        as="a"
        href="https://wa.me/917982471691"
        target="_blank"
        className="w-full rounded-3xl bg-orange-500 px-4 py-2 text-white md:w-auto"
      >
        <IoLogoWhatsapp size={24} />
        Need Help?
      </Button>
    </div>
  );
};

export default FilterBar;
