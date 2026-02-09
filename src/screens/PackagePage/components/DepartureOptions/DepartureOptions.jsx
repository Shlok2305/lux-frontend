import {
  Button,
  Input,
  useDisclosure,
  Card,
  CardBody,
} from "@nextui-org/react";
import { forwardRef, useEffect, useReducer, useState } from "react";
import { IoIosCheckmarkCircle, IoMdCloseCircle } from "react-icons/io";
import { IoLogoWhatsapp } from "react-icons/io5";

import AuthModal from "./components/AuthModal";
import PaymentModal from "./components/PaymentModal";

import initialState from "./store/initialState";
import reducer, {
  ADULTS_CHANGE_TYPE_MAPPING,
  PROMO_CHANGE_TYPE_MAPPING,
} from "./store/reducer";
import {
  ON_DEPARTURE_SELECT,
  ON_ADULTS_CHANGE,
  ON_PROMO_CHANGE,
} from "./store/actionTypes";

const DepartureOptions = forwardRef(
  ({
    formData,
    packageId,
    userId,
    title = "Departures",
    mainRef,
    packageRef,
  }) => {
    const updatedInitialState = {
      ...initialState,
      departures: formData.departures,
      departure: formData.departures[0],
    };
    //state for the payment scollable sidepanel thingy
    const [departureOptionsState, dispatch] = useReducer(
      reducer,
      updatedInitialState,
    );
    //state for the payment modal
    const {
      isOpen: paymentIsOpen,
      onOpen: paymentOnOpen,
      onOpenChange: paymentOnOpenChange,
    } = useDisclosure();
    // state for the auth modal
    const {
      isOpen: authIsOpen,
      onOpen: authOnOpen,
      onOpenChange: authOnOpenChange,
    } = useDisclosure();

    const formatDate = (dateString) => {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    };
    const totalAmount =
      Math.round(
        departureOptionsState.departure.price *
          departureOptionsState.adults *
          0.15 *
          10,
      ) / 10;

    const getPaymentInfo = () => {
      return;
    };

    const detailsRequiredForPayment = {
      departureDate: departureOptionsState.departure.date,
      adults: departureOptionsState.adults,
      promoCode: departureOptionsState.isPromoValid
        ? departureOptionsState.promoCode.toUpperCase()
        : null,
      totalAmount: totalAmount,
      pricePerPerson: departureOptionsState.departure.price,
      originalPrice: departureOptionsState.departure.originalPrice,
      discountPercentage: departureOptionsState.discountPercentage,
    };

    return (
      <div
        ref={mainRef}
        className="sticky right-0 top-16 mt-5 scroll-m-20 self-start pt-6"
      >
        <Card className="py-4" id="packages-card" ref={packageRef}>
          <CardBody className="items-center">
            <div className="w-11/12 rounded-lg bg-white">
              <h2 className="mb-4 text-xl font-bold">{title}</h2>

              {departureOptionsState.departures.map(
                (currentDeparture, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      dispatch({
                        type: ON_DEPARTURE_SELECT,
                        payload: currentDeparture,
                      })
                    }
                    className={`mb-2 flex w-full cursor-pointer items-center justify-between rounded-lg p-3 transition-colors duration-200 ${
                      currentDeparture.date ===
                      departureOptionsState.departure.date
                        ? "bg-orange-400 text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    <span>{formatDate(currentDeparture.date)}</span>
                    <span>₹ {currentDeparture.price}/person</span>
                  </button>
                ),
              )}

              <div className="my-4 flex items-center justify-between rounded-lg bg-gray-100 p-3">
                <span>No of Adults</span>
                <div className="flex items-center">
                  <button
                    onClick={() =>
                      dispatch({
                        type: ON_ADULTS_CHANGE,
                        payload: {
                          changeType: ADULTS_CHANGE_TYPE_MAPPING.DECREMENT,
                        },
                      })
                    }
                    className="rounded-l bg-gray-300 px-2 py-1"
                  >
                    -
                  </button>
                  <span className="px-4">{departureOptionsState.adults}</span>
                  <button
                    onClick={() =>
                      dispatch({
                        type: ON_ADULTS_CHANGE,
                        payload: {
                          changeType: ADULTS_CHANGE_TYPE_MAPPING.INCREMENT,
                        },
                      })
                    }
                    className="rounded-r bg-gray-300 px-2 py-1"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mb-1 flex space-x-2">
                <Input
                  isClearable
                  type="text"
                  placeholder="PROMO CODE"
                  onChange={(e) => {
                    dispatch({
                      type: ON_PROMO_CHANGE,
                      payload: {
                        changeType: PROMO_CHANGE_TYPE_MAPPING.CHANGE,
                        promoCode: e.target.value,
                      },
                    });
                  }}
                  color={
                    departureOptionsState.isPromoValid === null
                      ? "default"
                      : departureOptionsState.isPromoValid
                        ? "success"
                        : "danger"
                  }
                  isInvalid={
                    departureOptionsState.isPromoValid !== null &&
                    !departureOptionsState.isPromoValid
                  }
                  errorMessage={
                    !departureOptionsState.isPromoValid
                      ? departureOptionsState.promoMessage
                      : ""
                  }
                  onClear={() => {
                    dispatch({
                      type: ON_PROMO_CHANGE,
                      payload: {
                        changeType: PROMO_CHANGE_TYPE_MAPPING.RESET,
                      },
                    });
                  }}
                  endContent={
                    departureOptionsState.isPromoValid ? (
                      <IoIosCheckmarkCircle className="text-green-500" />
                    ) : (
                      <IoMdCloseCircle className="text-red-500" />
                    )
                  }
                />
                <Button
                  className="sm"
                  color="warning"
                  variant="bordered"
                  onClick={() =>
                    dispatch({
                      type: ON_PROMO_CHANGE,
                      payload: { changeType: PROMO_CHANGE_TYPE_MAPPING.APPLY },
                    })
                  }
                >
                  APPLY
                </Button>
              </div>

              {departureOptionsState.isPromoValid && (
                <div className="text-m flex items-center">
                  <IoIosCheckmarkCircle className="mx-1 mt-px text-green-500" />
                  <div className="text-xs text-green-500">
                    {departureOptionsState.promoMessage}
                  </div>
                </div>
              )}

              <>
                <Button
                  onClick={(e) => {
                    e.preventDefault();
                    if (!userId) {
                      authOnOpen(e);
                    } else {
                      paymentOnOpen(e);
                    }
                  }}
                  className="mb-2 mt-4 w-full rounded-lg bg-orange-500 py-3 font-bold text-white transition-colors duration-200 hover:bg-orange-600"
                >
                  Pay ₹{totalAmount.toLocaleString("en-IN")}
                  /- Now
                </Button>
                <PaymentModal
                  isOpen={paymentIsOpen}
                  onOpenChange={paymentOnOpenChange}
                  paymentOnOpen={paymentOnOpen}
                  detailsRequiredForPayment={detailsRequiredForPayment}
                  packageId={packageId}
                  userId={userId}
                  isSoloTrip={departureOptionsState.isSoloTrip}
                  departureData={departureOptionsState.departure}
                />
                <AuthModal
                  isOpen={authIsOpen}
                  onOpenChange={authOnOpenChange}
                  userId={userId}
                />
              </>
              <Button
                as="a"
                href="https://wa.me/917982471691"
                target="_blank"
                className="w-full rounded-lg border bg-white py-3 font-bold text-gray-700 transition-colors duration-200 hover:bg-gray-100"
              >
                <IoLogoWhatsapp size={24} />
                Consult an Expert
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>
    );
  },
);

DepartureOptions.displayName = "DepartureOptions";

export default DepartureOptions;
