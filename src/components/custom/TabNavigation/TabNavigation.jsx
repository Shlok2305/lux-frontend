import { Button } from "@nextui-org/react";
import { IoLogoWhatsapp } from "react-icons/io5";

const TabNavigation = ({ activeTab, setActiveTab }) => {
  const tabs = [
    "Itinerary",
    "Tour Information",
    "Key Highlights",
    "Inclusions and Exclusions",
    "Policy And Terms",
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    scrollToSection(tab.toLowerCase().replace(/ /g, "-"));
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
      <Button
        as="a"
        href="https://wa.me/917982471691"
        target="_blank"
        className="mb-4 w-1/2 self-center rounded-full bg-orange-500 px-6 py-1 text-white transition-colors duration-200 hover:bg-orange-600 sm:hidden"
      >
        <IoLogoWhatsapp size={24} />
        Need Help?
      </Button>
      <div className="overflow-x-auto scrollbar-hide sm:flex-grow">
        <div className="flex flex-nowrap space-x-4">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`whitespace-nowrap px-4 py-2 font-semibold ${
                activeTab === tab
                  ? "border-b-2 border-orange-500 text-orange-500"
                  : "text-gray-500 hover:text-orange-500"
              }`}
              onClick={() => handleTabClick(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <Button
        as="a"
        href="https://wa.me/917982471691"
        target="_blank"
        className="ml-4 hidden flex-shrink-0 rounded-full bg-orange-500 px-6 py-1 text-white transition-colors duration-200 hover:bg-orange-600 sm:inline-flex"
      >
        <IoLogoWhatsapp size={24} />
        Need Help?
      </Button>
    </div>
  );
};

export default TabNavigation;
