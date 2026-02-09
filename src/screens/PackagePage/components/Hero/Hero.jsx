import {
  MdArrowForward,
  MdFlight,
  MdHotel,
  MdLocalActivity,
  MdLocationCity,
  MdTransferWithinAStation,
} from "react-icons/md";
import { useDisclosure } from "@nextui-org/react";

import FeedbackCarousel from "src/components/custom/Carousel";
import ImageCard from "src/components/custom/ImageCard";
import StarRating from "src/components/custom/StarRating";
import LuxModal from "src/components/custom/LuxModal";
import { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import "./Hero.css";
import { useLocation } from "react-router-dom";

const iconMap = {
  Flights: MdFlight,
  Hotels: MdHotel,
  Cities: MdLocationCity,
  Transfers: MdTransferWithinAStation,
  Activities: MdLocalActivity,
};

const TripDetail = ({ icon: Icon, text }) => (
  <div className="flex flex-col items-center px-2">
    <Icon className="text-2xl" />
    <span className="text-xs">{text}</span>
  </div>
);

const Hero = ({ heroData }) => {
  const { isOpen: isPrimaryOpen, onOpenChange: onPrimaryOpenChange } =
    useDisclosure();
  const { isOpen: isSecondaryOpen, onOpenChange: onSecondaryOpeneChange } =
    useDisclosure();
  const { isOpen: isTertiaryOpen, onOpenChange: onTertiaryOpenChange } =
    useDisclosure();
  const [images, setImages] = useState(null);
  //fetch location from reat router
  const location = useLocation();
  console.log(location, "location");
  useEffect(() => {
    const fetchFiles = async () => {
      try {
        const pathname = window.location.pathname.split("/");
        const one = pathname[1];
        const two = pathname[2];
        const three = pathname[3];

        //get images from primary, secondary and tertiary folders
        const primaryResponse = await axios.get(
          `/countries/${two}/${three}/primary/index.json`,
        );
        const secondaryResponse = await axios.get(
          `/countries/${two}/${three}/secondary/index.json`,
        );
        const tertiaryResponse = await axios.get(
          `/countries/${two}/${three}/tertiary/index.json`,
        );

        const heroImagesContainer = {
          primary: primaryResponse.data.map((item) => ({
            image: `/countries/${two}/${three}/primary/${item}`,
            title: item,
          })),
          secondary: secondaryResponse.data.map((item) => ({
            image: `/countries/${two}/${three}/secondary/${item}`,
            title: item,
          })),
          tertiary: tertiaryResponse.data.map((item) => ({
            image: `/countries/${two}/${three}/tertiary/${item}`,
            title: item,
          })),
        };

        setImages(heroImagesContainer);

        // const response = await axios.get(
        //   `/countries/${two}/${three}/batman/index.json`,
        // );
        // const heroImagesContainer = response.data.map((item) => {
        //   return {
        //     image: `/countries/${two}/${three}/batman/${item}`,
        //     title: item,
        //   };
        // });
        // setHeroImages(heroImagesContainer);
      } catch (error) {
        console.error("Error fetching files:", error);
      }
    };

    fetchFiles();
  }, [location.pathname]);
  console.log(images, "images");
  const [thumbsSwiper, setThumbsSwiper] = useState(false);

  return (
    <div className="grid grid-cols-1 gap-4 p-4 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-3">
        <div className="flex h-full gap-4 overflow-x-auto overflow-y-hidden md:grid md:grid-cols-7 lg:overflow-x-visible">
          <div className="h-full w-full min-w-[280px] flex-shrink-0 md:col-span-4 md:w-auto">
            <LuxModal
              isOpen={isPrimaryOpen}
              onOpenChange={(e) => {
                onPrimaryOpenChange(e);
              }}
              modalSize="5xl"
              showHeader={false}
              showFooter={false}
              modalClassName="bg-transparent shadow-none"
              bodyContent={
                <>
                  <Swiper
                    key="1"
                    loop={true}
                    spaceBetween={10}
                    navigation={true}
                    thumbs={{ swiper: thumbsSwiper }}
                    modules={[FreeMode, Navigation, Thumbs]}
                    className="mySwiper2"
                  >
                    {images?.primary &&
                      images.primary.map((item, index) => {
                        return (
                          <SwiperSlide
                            key={item.title}
                            virtualIndex={item.title}
                            className="!bg-transparent"
                          >
                            <div className="swiper-zoom-container">
                              <ImageCard
                                key={index}
                                image={item.image}
                                altText={item.title}
                                content={
                                  <div className="flex items-center justify-between text-white">
                                    <span className="text-lg font-semibold">
                                      {item.title}
                                    </span>
                                    <MdArrowForward />
                                  </div>
                                }
                              />
                            </div>
                          </SwiperSlide>
                        );
                      })}
                  </Swiper>
                </>
              }
            />
            <ImageCard
              onClick={() => onPrimaryOpenChange(true)}
              image={images?.primary[0]?.image}
              altText={images?.primary[0]?.title}
              content={
                <div className="flex items-center justify-between text-white">
                  <span className="text-lg font-semibold">
                    {images?.primary[0]?.title}
                  </span>
                  <MdArrowForward />
                </div>
              }
            />
          </div>
          <div className="flex h-full flex-col gap-4 md:col-span-3 md:grid">
            <div className="w-full min-w-[280px] flex-shrink-0 md:w-auto">
              <LuxModal
                isOpen={isSecondaryOpen}
                onOpenChange={(e) => {
                  onSecondaryOpeneChange(e);
                }}
                modalSize="5xl"
                showHeader={false}
                showFooter={false}
                modalClassName="bg-transparent shadow-none"
                bodyContent={
                  <>
                    <Swiper
                      key="2"
                      loop={true}
                      spaceBetween={10}
                      navigation={true}
                      thumbs={{ swiper: thumbsSwiper }}
                      modules={[FreeMode, Navigation, Thumbs]}
                      className="mySwiper2"
                    >
                      {images?.secondary &&
                        images.secondary.map((item, index) => {
                          console.log(
                            item.image,
                            "sec----------------------------------------",
                          );
                          return (
                            <SwiperSlide
                              key={item.title}
                              virtualIndex={item.title}
                              className="!bg-transparent"
                            >
                              <div className="swiper-zoom-container">
                                <ImageCard
                                  key={index}
                                  image={item.image}
                                  altText={item.title}
                                  content={
                                    <div className="flex items-center justify-between text-white">
                                      <span className="text-lg font-semibold">
                                        {item.title}
                                      </span>
                                      <MdArrowForward />
                                    </div>
                                  }
                                />
                              </div>
                            </SwiperSlide>
                          );
                        })}
                    </Swiper>
                  </>
                }
              />
              <ImageCard
                onClick={() => onSecondaryOpeneChange(true)}
                image={images?.secondary[0]?.image}
                altText={images?.secondary[0]?.title}
                content={
                  <div className="flex items-center justify-between text-white">
                    <span className="text-lg font-semibold">
                      {images?.secondary[0]?.title}
                    </span>
                    <MdArrowForward />
                  </div>
                }
              />
            </div>
            <div className="w-full min-w-[280px] flex-shrink-0 md:w-auto">
              <LuxModal
                isOpen={isTertiaryOpen}
                onOpenChange={(e) => {
                  onTertiaryOpenChange(e);
                }}
                modalSize="5xl"
                showHeader={false}
                showFooter={false}
                modalClassName="bg-transparent shadow-none"
                bodyContent={
                  <>
                    <Swiper
                      key="3"
                      loop={true}
                      spaceBetween={10}
                      navigation={true}
                      thumbs={{ swiper: thumbsSwiper }}
                      modules={[FreeMode, Navigation, Thumbs]}
                      className="mySwiper2"
                    >
                      {images?.tertiary &&
                        images.tertiary.map((item, index) => {
                          // console.log(
                          //   item,
                          //   "ter----------------------------------------",
                          // );
                          return (
                            <SwiperSlide
                              key={item.title}
                              virtualIndex={item.title}
                              className="!bg-transparent"
                            >
                              <div className="swiper-zoom-container">
                                <ImageCard
                                  key={index}
                                  image={item.image}
                                  altText={item.title}
                                  content={
                                    <div className="flex items-center justify-between text-white">
                                      <span className="text-lg font-semibold">
                                        {item.title}
                                      </span>
                                      <MdArrowForward />
                                    </div>
                                  }
                                />
                              </div>
                            </SwiperSlide>
                          );
                        })}
                    </Swiper>
                  </>
                }
              />
              <ImageCard
                onClick={() => onTertiaryOpenChange(true)}
                image={images?.tertiary[0]?.image}
                altText={images?.tertiary[0]?.title}
                content={
                  <div className="flex items-center justify-between text-white">
                    <span className="text-lg font-semibold">
                      {images?.tertiary[0]?.title}
                    </span>
                    <MdArrowForward />
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-rows-9 space-y-4 lg:col-span-2">
        <div className="row-span-2 grid grid-cols-5 gap-4">
          <div className="col-span-2 content-center rounded-lg bg-gray-100 p-6">
            <h3 className="text-gray-600">Happy Guests</h3>
            <p className="text-2xl font-bold">{heroData.happyGuests}</p>
          </div>
          <div className="col-span-3 content-center rounded-lg bg-gray-100 p-6">
            <StarRating
              title="Customer Rating"
              rating={heroData.customerRating}
              titleClassName="mb-1.5"
            />
          </div>
        </div>
        <div className="row-span-3 flex items-center justify-around rounded-lg bg-gray-100 sm:p-4">
          {Object.entries(heroData.travelMeta).map(([key, value]) => {
            const Icon = iconMap[key];
            return (
              <TripDetail key={key} icon={Icon} text={`${value} ${key}`} />
            );
          })}
        </div>
        <div className="row-span-4 grid">
          <FeedbackCarousel reviews={heroData.packageReviews} />
        </div>
      </div>
    </div>
  );
};

export default Hero;
