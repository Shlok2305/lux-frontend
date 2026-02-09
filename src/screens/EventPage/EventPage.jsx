import { useRef, useState, useEffect } from "react";

import ExploreDestinations from "src/components/custom/ExploreDestinations";
import FullScreenHero from "src/components/custom/FullScreenHero";
import Highlights from "src/components/custom/Highlights";
import InclusionsExclusions from "src/components/custom/InclusionsExclusions";
import Itinerary from "src/components/custom/Itinerary";
// import Payment from "src/components/custom/Payment";
import TabNavigation from "src/components/custom/TabNavigation";
import Terms from "src/components/custom/Terms";
import TourInformation from "src/components/custom/TourInformation";
import { useLocation } from "react-router-dom";
import useFetchEventByRoute from "../../hooks/useFetchEventByRoute";
import getUserId from "../../utils/getUserId";

const EventPage = () => {
  const [activeTab, setActiveTab] = useState("Itinerary");
  const paymentRef = useRef(null);
  const exclusionsRef = useRef(null);
  const packageRef = useRef(null);
  const [userId, setUserId] = useState(null);
  const [isUserIdLoading, setIsUserIdLoading] = useState(true);
  const path = useLocation().pathname;
  const packageRoute = path.split("/").pop();
  const { data: eventData } = useFetchEventByRoute(packageRoute);
  useEffect(() => {
    async function fetchUserId() {
      const userId = await getUserId();
      setUserId(userId);
      setIsUserIdLoading(false);
    }
    fetchUserId();
  }, []);

  // Generic scroll function that takes a ref as a parameter
  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen">
      <FullScreenHero
        data={eventData.event_data.headerData}
        scrollToPackages={() => scrollToSection(packageRef)}
        isEvent={true}
      />
      <div className="px-4 md:px-24 lg:px-48">
        <div className="mt-6 pb-8 md:pb-16">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="p-4 sm:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <Itinerary
                  itineraryData={eventData.event_data.itinerary}
                  scrollToExclusions={() => scrollToSection(exclusionsRef)}
                />
              </div>
              <div className="lg:col-span-1">
                {/* <Payment
                  formData={eventData.event_data}
                  packageId={eventData.id}
                  ref={paymentRef}
                  packageRef={packageRef}
                  userId={userId}
                  isUserIdLoading={isUserIdLoading}
                  title="Buy package"
                  isEvent={true}
                /> */}
              </div>
            </div>
          </div>
          <div className="p-4 sm:p-8">
            <TourInformation
              tourInformation={eventData.event_data.tourInformation}
            />
            <div className="mb-8 flex flex-col gap-2 lg:flex-row">
              <div className="lg:w-3/5">
                <Highlights highlights={eventData.event_data.keyHighlights} />
              </div>
              <div className="lg:w-2/5">
                <InclusionsExclusions
                  inclusionsExclusions={
                    eventData.event_data.inclusionsExclusions
                  }
                  ref={exclusionsRef}
                />
              </div>
            </div>
            <div id="policy-and-terms" className="mb-8">
              <h2 className="mb-4 ml-6 text-2xl font-bold">Policy and Terms</h2>
              <Terms terms={eventData.event_data.terms} />
            </div>
          </div>
          <ExploreDestinations />
        </div>
      </div>
    </div>
  );
};

export default EventPage;
