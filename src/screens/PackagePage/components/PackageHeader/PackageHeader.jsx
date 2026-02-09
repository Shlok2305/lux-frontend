import {
  Divider,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Snippet,
} from "@nextui-org/react";
import {
  IoLogoFacebook,
  IoLogoLinkedin,
  IoLogoWhatsapp,
} from "react-icons/io5";
import {
  MdCalendarToday,
  MdGroup,
  MdHomeFilled,
  MdIosShare,
  MdOutlineFlightTakeoff,
} from "react-icons/md";

import { BsTwitterX } from "react-icons/bs";

const PackageHeader = ({ headerData, scrollToPayment }) => {
  const currentUrl = typeof window !== "undefined" ? window.location.href : "";

  const shareUrls = {
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(
      currentUrl,
    )}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      currentUrl,
    )}`,
    twitter: `https://twitter.com/intent/post?url=${encodeURIComponent(
      currentUrl,
    )}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      currentUrl,
    )}`,
  };

  const handleShare = (platform) => {
    window.open(shareUrls[platform], "_blank", "noopener,noreferrer");
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex items-start justify-between sm:items-center">
        <div className="flex flex-wrap items-center text-sm text-gray-500">
          <MdHomeFilled size={16} className="mr-1 mt-0.5 sm:h-4 sm:w-4" />
          <span className="mr-2">&gt;</span>
          <span className="mr-2 underline">Countries</span>
          <span className="mr-2">&gt;</span>
          <span className="mr-2 underline">{headerData.route.countryName}</span>
          <span className="mr-2">&gt;</span>
          <span className="underline">{headerData.route.packageName}</span>
        </div>
        <Popover placement="bottom">
          <PopoverTrigger>
            <button className="flex items-center text-sm underline">
              <MdIosShare className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
              Share
            </button>
          </PopoverTrigger>
          <PopoverContent>
            <div className="px-1 py-2">
              <div className="py-2 text-small font-bold">
                Share this link via:
              </div>
              <div className="flex gap-4">
                <IoLogoWhatsapp
                  className="cursor-pointer text-2xl text-[#25D366] hover:opacity-80"
                  onClick={() => handleShare("whatsapp")}
                />
                <IoLogoFacebook
                  className="cursor-pointer text-2xl text-[#1877F2] hover:opacity-80"
                  onClick={() => handleShare("facebook")}
                />
                <BsTwitterX
                  className="cursor-pointer text-2xl text-black hover:opacity-80"
                  onClick={() => handleShare("twitter")}
                />
                <IoLogoLinkedin
                  className="cursor-pointer text-2xl text-[#0A66C2] hover:opacity-80"
                  onClick={() => handleShare("linkedin")}
                />
              </div>
              <div className="hidden w-0 md:block md:w-fit">
                <Divider className="my-4" />
                <Snippet hideSymbol>{currentUrl}</Snippet>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col items-start justify-between sm:flex-row sm:items-end">
        <div className="mb-4 w-full sm:mb-0 sm:w-auto">
          <h1 className="mb-2 text-3xl font-bold">
            {headerData.packageHeading}
          </h1>
          <div className="flex flex-wrap items-center text-sm text-gray-600">
            <div className="mr-4 flex items-center">
              <MdCalendarToday className="mr-1 h-4 w-4" />
              <span>{headerData.packageDuration}</span>
            </div>
            <div className="mr-4 flex items-center">
              <MdGroup className="mr-1 h-4 w-4" />
              <span>{headerData.packageType}</span>
            </div>
            <div className="flex items-center">
              <MdOutlineFlightTakeoff className="mr-1 h-4 w-4" />
              <span>Multiple Departure</span>
            </div>
          </div>
        </div>
        <div className="flex-end flex w-full sm:w-auto">
          <div className="mr-4 w-fit sm:w-auto">
            <div className="whitespace-nowrap text-xs text-gray-500">
              STARTING FROM
            </div>
            <div className="whitespace-nowrap text-xl font-bold sm:text-right">
              {headerData.startingPackagePrice}
            </div>
            <div className="text-xs text-gray-500 sm:text-right">/person</div>
          </div>
          <button
            onClick={scrollToPayment}
            className="w-full rounded-md bg-orange-500 px-4 py-2 font-semibold text-white sm:w-auto"
          >
            View Departures & Prices
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackageHeader;
