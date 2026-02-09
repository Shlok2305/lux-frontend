import { MdCalendarToday, MdCurrencyRupee } from "react-icons/md";

import FilterBar from "../components/FilterBar";
import Help from "../components/Help";
import Hero from "./components/Hero";
import { IoMdGlobe } from "react-icons/io";
import PackagesList from "../components/PackagesList";
import React from "react";

const Collections = ({ collectionData }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Hero packageData={collectionData} />
      <FilterBar
        filters={[
          { filterName: "No of Days", icon: MdCalendarToday },
          { filterName: "Budget", icon: MdCurrencyRupee },
          { filterName: "Country", icon: IoMdGlobe },
        ]}
      />
      <div className="px-4 md:px-24 md:py-8 lg:px-48">
        <div className="flex flex-col gap-6 md:grid md:grid-cols-1 lg:grid-cols-3">
          <div className="md:col-span-2">
            <PackagesList packages={collectionData.packages} />
          </div>
          <div className="order-last mb-6 w-full">
            <Help />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collections;
