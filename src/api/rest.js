import { plainAxios, protectedAxios } from "./axios";

const fetchCountriesData = async () => {
  const response = await plainAxios.get(
    "https://api.luxpackers.com/v1/fetch/countryData",
    // "http://localhost:3000/v1/fetch/countryData",
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const fetchCountryByRoute = async (route) => {
  const response = await plainAxios.get(
    // `http://localhost:3000/v1/fetch/countries/${route}`,
    `https://api.luxpackers.com/v1/fetch/countries/${route}`,
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const fetchPopularPackageData = async () => {
  const response = await plainAxios.get(
    "https://api.luxpackers.com/v1/fetch/popularPackageData",
    // "http://localhost:3000/v1/fetch/popularPackageData",
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const fetchCollectionData = async () => {
  const response = await plainAxios.get(
    "https://api.luxpackers.com/v1/fetch/collectionData",
    // "http://localhost:3000/v1/fetch/collectionData",
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const fetchPackageData = async () => {
  const response = await plainAxios.get(
    // "http://localhost:3000/v1/fetch/all-packages",
    "https://api.luxpackers.com/v1/fetch/all-packages",
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const fetchPackageByRoute = async (route) => {
  const response = await plainAxios.get(
    // `http://localhost:3000/v1/fetch/package/${route}`,
    `https://api.luxpackers.com/v1/fetch/package/${route}`,
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const fetchEventByRoute = async (route) => {
  const response = await plainAxios.get(
    // `http://localhost:3000/v1/fetch/events/${route}`,
    `https://api.luxpackers.com/v1/fetch/events/${route}`,
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

/**
 * ProtectedRoute endopoints for user profile
 */

const fetchUserProfile = async ({ userId }) => {
  // return await protectedAxios.get(
  //   `http://localhost:3000/v1/user/profile?userId=${userId}`,
  // );
  return await protectedAxios.get(
    `https://api.luxpackers.com/v1/user/profile?userId=${userId}`,
  );
};

const fetchUserBookingDetails = async ({ userId }) => {
  // return await protectedAxios.get(
  //   `http://localhost:3000/v1/user/payment-history?userId=${userId}`,
  // );
  return await protectedAxios.get(
    `https://api.luxpackers.com/v1/user/payment-history?userId=${userId}`,
  );
};

const updateUserProfile = async ({ userId, payload }) => {
  //destructure payload, and only send the fields that are not empty

  return await protectedAxios.post(
    // `http://localhost:3000/v1/user/update-profile?userId=${userId}`,
    `https://api.luxpackers.com/v1/user/update-profile?userId=${userId}`,
    payload,
  );
};

/**
 * Auth endpoint
 */

const sendSignUpOtpToEmail = async (email, password) => {
  const response = await plainAxios.post(
    "https://api.luxpackers.com/v1/auth/signup",
    { email, password },
  ); // Replace with your API endpoint
  // const response = await plainAxios.post(
  //   "http://localhost:3000/v1/auth/signup",
  //   { email, password },
  // ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const verifySignUpOtp = async (email, otp) => {
  const response = await plainAxios.post(
    "https://api.luxpackers.com/v1/verify-signup-email-otp",
    { email, otp },
  ); // Replace with your API endpoint
  // const response = await plainAxios.post(
  //   "http://localhost:3000/v1/auth/verify-signup-email-otp",
  //   { email, otp },
  // ); // R
  const data = response.data;

  return data;
};

/**
 * Razorpay integrations
 */

// the function takes packageId, userId, amount as input and returns the response from the API using axios
const generateOrderId = async ({
  packageId,
  userId,
  packageType,
  packageDate,
}) => {
  // const response = await protectedAxios.post(
  //   "http://localhost:3000/v1/payment/generate-order-id",
  //   { packageId, userId, packageType, packageDate },
  // ); // Replace with your API endpoint
  const response = await protectedAxios.post(
    "https://api.luxpackers.com/v1/payment/generate-order-id",
    { packageId, userId, packageType, packageDate },
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

const verifyRazorpayPaymentStatus = async ({
  razorpay_payment_id,
  razorpay_order_id,
  razorpay_signature,
}) => {
  // const response = await protectedAxios.post(
  //   "http://localhost:3000/v1/payment/payment-status",
  //   { razorpay_payment_id, razorpay_order_id, razorpay_signature },
  // ); // Replace with your API

  const response = await protectedAxios.post(
    "https://api.luxpackers.com/v1/payment/payment-status",
    { razorpay_payment_id, razorpay_order_id, razorpay_signature },
  ); // Replace with your API endpoint
  const data = response.data;

  return data;
};

export {
  fetchCollectionData,
  fetchCountriesData,
  fetchCountryByRoute,
  fetchPackageByRoute,
  fetchPackageData,
  fetchEventByRoute,
  fetchPopularPackageData,
  fetchUserProfile,
  generateOrderId,
  sendSignUpOtpToEmail,
  updateUserProfile,
  verifySignUpOtp,
  fetchUserBookingDetails,
  verifyRazorpayPaymentStatus,
};
