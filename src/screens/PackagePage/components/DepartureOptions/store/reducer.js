import {
  ON_DEPARTURE_SELECT,
  ON_ADULTS_CHANGE,
  ON_PROMO_CHANGE,
} from "./actionTypes";

import initialState from "./initialState";

const updatePromoMessage = (
  isPromoValid,
  adults,
  departure,
  discountPercentage,
) => {
  if (isPromoValid) {
    const savedAmount = Math.round(
      departure.originalPrice * (discountPercentage / 100) * adults,
    );
    return `Promo applied. You saved Rs. ${savedAmount}.`;
  } else {
    return "";
  }
};

const updatedDiscountedPrices = (departures, departure, discountPercentage) => {
  const updatedDepartures = departures.map((departureListItem) => ({
    ...departureListItem,
    price: Math.round(
      departureListItem.originalPrice * (1 - discountPercentage / 100),
    ),
  }));

  const updatedDeparture = {
    ...departure,
    price: Math.round(departure.originalPrice * (1 - discountPercentage / 100)),
  };

  return {
    updatedDepartures,
    updatedDeparture,
  };
};

const ADULTS_CHANGE_TYPE_MAPPING = {
  INCREMENT: "INCREMENT",
  DECREMENT: "DECREMENT",
};

const PROMO_CHANGE_TYPE_MAPPING = {
  CHANGE: "CHANGE",
  RESET: "RESET",
  APPLY: "APPLY",
};

const VALID_PROMO_CODES = ["WELCOME10", "FLAT10", "NEW10"];
const DISCOUNT_PERCENTAGE = 10;

const reducer = (state = initialState, action) => {
  const { type, payload } = action;
  switch (type) {
    case ON_DEPARTURE_SELECT: {
      let updatedDeparture = {
        ...payload,
        price: Math.round(
          state.departure.originalPrice * (1 - state.discountPercentage / 100),
        ),
      };
      return {
        ...state,
        departure: updatedDeparture,
        isSoloTrip: false,
        promoMessage: updatePromoMessage(
          state.isPromoValid,
          state.adults,
          updatedDeparture,
          state.discountPercentage,
        ),
      };
    }
    case ON_ADULTS_CHANGE: {
      const changeType = ADULTS_CHANGE_TYPE_MAPPING[payload.changeType];
      let adultsCopy = state.adults;

      if (changeType === "INCREMENT") {
        adultsCopy = adultsCopy + 1;
      } else if (changeType === "DECREMENT" && adultsCopy > 2) {
        adultsCopy = adultsCopy - 1;
      }
      return {
        ...state,
        adults: adultsCopy,
      };
    }
    case ON_PROMO_CHANGE: {
      const { changeType, promoCode } = payload;
      const { CHANGE, RESET, APPLY } = PROMO_CHANGE_TYPE_MAPPING;
      const promoChangeType = PROMO_CHANGE_TYPE_MAPPING[changeType];
      const updatedState = { ...state };

      if (promoChangeType === CHANGE) {
        updatedState.promoCode = promoCode;
        updatedState.isPromoValid = null;
      } else if (promoChangeType === RESET) {
        const { updatedDepartures, updatedDeparture } = updatedDiscountedPrices(
          state.departures,
          state.departure,
          0,
        );
        updatedState.departures = updatedDepartures;
        updatedState.departure = updatedDeparture;
        updatedState.discountPercentage = 0;
        updatedState.isPromoValid = null;
        updatedState.promoCode = "";
        updatedState.promoMessage = "";
      } else if (promoChangeType === APPLY) {
        if (!VALID_PROMO_CODES.includes(state.promoCode)) {
          updatedState.isPromoValid = false;
          updatedState.promoMessage = "Invalid promo code";
          updatedState.discountPercentage = 0;
        } else {
          const { updatedDepartures, updatedDeparture } =
            updatedDiscountedPrices(
              state.departures,
              state.departure,
              DISCOUNT_PERCENTAGE,
            );
          updatedState.departures = updatedDepartures;
          updatedState.departure = updatedDeparture;
          updatedState.isPromoValid = true;
          updatedState.discountPercentage = DISCOUNT_PERCENTAGE;
          updatedState.promoMessage = updatePromoMessage(
            true,
            state.adults,
            state.departure,
            DISCOUNT_PERCENTAGE,
          );
        }
      }

      return updatedState;
    }
    default:
      return state;
  }
};

export default reducer;
export { ADULTS_CHANGE_TYPE_MAPPING, PROMO_CHANGE_TYPE_MAPPING };
