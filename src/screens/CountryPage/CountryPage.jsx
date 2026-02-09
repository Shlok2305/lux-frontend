import { MdCalendarToday, MdCurrencyRupee } from "react-icons/md";
import { useLocation } from "react-router-dom";

import About from "src/components/custom/About";
import ExploreDestinations from "src/components/custom/ExploreDestinations";
import FilterBar from "src/components/custom/FilterBar";
import Help from "src/components/custom/Help";
import FullScreenHero from "src/components/custom/FullScreenHero";
import PackagesList from "src/components/custom/PackagesList";
import useFetchCountryByRoute from "../../hooks/useFetchCountryByRoute";

const CountryPage = () => {
  const path = useLocation().pathname;
  const country = path.split("/").pop();
  const { data: countryData } = useFetchCountryByRoute(country);
  return (
    <div className="min-h-screen">
      <FullScreenHero data={countryData.country_data} />
      <FilterBar
        filters={[
          { filterName: "No of Days", icon: MdCalendarToday },
          { filterName: "Budget", icon: MdCurrencyRupee },
        ]}
      />
      <div className="px-4 md:px-24 lg:px-48">
        <div className="mt-6 pb-8 md:mt-12 md:pb-16">
          <div className="flex flex-col gap-6 md:grid md:grid-cols-1 xl:grid-cols-3">
            <div className="md:col-span-2">
              <PackagesList packages={countryData.packages} />
            </div>
            <div className="order-last w-full">
              <Help />
            </div>
          </div>
          <div className="mt-8">
            <About packageData={countryData.country_data} />
          </div>
          <ExploreDestinations />
        </div>
      </div>
    </div>
  );
};

export default CountryPage;
