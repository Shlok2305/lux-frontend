import { useRef, useState, useEffect } from "react";

import ExploreDestinations from "src/components/custom/ExploreDestinations";
import PackageHeader from "./components/PackageHeader";
import Hero from "./components/Hero";
import Highlights from "src/components/custom/Highlights";
import InclusionsExclusions from "src/components/custom/InclusionsExclusions";
import Itinerary from "src/components/custom/Itinerary";
import DepartureOptions from "./components/DepartureOptions";
import TabNavigation from "src/components/custom/TabNavigation";
import Terms from "src/components/custom/Terms";
import TourInformation from "src/components/custom/TourInformation";
import { useLocation } from "react-router-dom";
import useFetchPackageByRoute from "../../hooks/useFetchPackageByRoute";
import { useAuth } from "src/hooks/useAuth";

const PackagePage = () => {
  const [activeTab, setActiveTab] = useState("Itinerary");
  const paymentRef = useRef(null);
  const exclusionsRef = useRef(null);
  const path = useLocation().pathname;
  const packageRoute = path.split("/").pop();
  const { data: packageData } = useFetchPackageByRoute(packageRoute);

  const { userId } = useAuth();

  const scrollToPayment = () => {
    paymentRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToExclusions = () => {
    exclusionsRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
      <PackageHeader
        headerData={packageData.package_data.headerData}
        scrollToPayment={scrollToPayment}
      />
      <Hero heroData={packageData.package_data.heroData} />
      <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="p-4 sm:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Itinerary
              itineraryData={packageData.package_data.itinerary}
              scrollToExclusions={scrollToExclusions}
            />
          </div>
          <div className="lg:col-span-1">
            <DepartureOptions
              formData={packageData.package_data}
              packageId={packageData.id}
              mainRef={paymentRef}
              userId={userId}
            />
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-8">
        <TourInformation
          tourInformation={packageData.package_data.tourInformation}
        />
        <div className="mb-8 flex flex-col gap-2 lg:flex-row">
          <div className="lg:w-3/5">
            <Highlights highlights={packageData.package_data.keyHighlights} />
          </div>
          <div className="lg:w-2/5">
            <InclusionsExclusions
              inclusionsExclusions={
                packageData.package_data.inclusionsExclusions
              }
              ref={exclusionsRef}
            />
          </div>
        </div>
        <div id="policy-and-terms" className="mb-8">
          <h2 className="mb-4 ml-6 text-2xl font-bold">Policy and Terms</h2>
          <Terms terms={packageData.package_data.terms} />
        </div>
      </div>
      <ExploreDestinations />
    </div>
  );
};

export default PackagePage;
