import { useState } from "react";

import { MdCalendarToday } from "react-icons/md";

import ProfileDetails from "../ProfileDetails";
import { useFetchUserProfile } from "src/api/hooks";
import { Button, Spinner } from "@nextui-org/react";
import Loader from "src/components/custom/Loader";

const BookingDetails = ({
  detailsRequiredForPayment,
  userId,
  initiatePayment,
  isPaymentLoading,
}) => {
  // throw new Promise((resolve) => setTimeout(resolve, 0));
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const [errors, setErrors] = useState({});
  const {
    data: { data: packageData },
  } = useFetchUserProfile(userId);
  const [formData, setFormData] = useState({
    firstName: packageData?.first_name || "",
    lastName: packageData?.last_name || "",
    email: packageData?.email || "",
    address: packageData?.address || "",
    phone: packageData?.phone || "",
    postalCode: packageData?.postal_code || "",
    city: packageData?.city || "",
    state: packageData?.state || "",
    country: packageData?.country || "",
  });
  const [isProfileUpdateLoading, setIsProfileUpdateLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    const error = validateField(name, value);
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error,
    }));
  };

  const validateField = (name, value) => {
    let error = "";
    switch (name) {
      case "firstName":
        if (!value) error = "First Name is required";
        break;

      case "lastName":
        if (!value) error = "Last Name is required";
        break;

      case "email":
        if (!value) {
          error = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = "Email is invalid";
        }
        break;

      case "phone":
        if (!value) {
          error = "Phone Number is required";
        } else if (!/^\d{10}$/.test(value)) {
          error = "Phone Number is invalid";
        }
        break;
      case "postalCode":
        if (formData.postalCode && !/^\d{6}$/.test(value)) {
          error = "Pin Code is invalid";
        }
        break;
      case "city":
        // filed is not reuired, but if entered, it should be valid
        if (!/^[a-zA-Z\s]*$/.test(value)) {
          error = "City is invalid";
        }
        break;
      case "state":
        // filed is not reuired, but if entered, it should be valid
        if (!/^[a-zA-Z\s]*$/.test(value)) {
          error = "State is invalid";
        }
        break;
      case "country":
        // filed is not reuired, but if entered, it should be valid
        if (!/^[a-zA-Z\s]*$/.test(value)) {
          error = "Country is invalid";
        }
        break;
      default:
        break;
    }
    return error;
  };

  // Calculate savings if there's a discount
  const savings =
    detailsRequiredForPayment.discountPercentage > 0
      ? (detailsRequiredForPayment.originalPrice -
          detailsRequiredForPayment.pricePerPerson) *
        detailsRequiredForPayment.adults
      : 0;

  return (
    <div className="flex flex-col gap-8 pb-2 pt-5 md:ml-6 md:flex-row">
      <div className="md:w-3/5">
        <h3 className="text-left text-2xl font-semibold md:text-4xl">
          Let&apos;s Make This Trip Real!
        </h3>
        <div className="rounded-lg bg-white py-6">
          <ProfileDetails
            errors={errors}
            handleChange={handleChange}
            formData={formData}
            isProfileUpdateLoading={isProfileUpdateLoading}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between rounded-lg bg-gray-100 p-4 md:w-2/5 md:px-8 md:py-6">
        <div className="">
          <section className="flex flex-col items-center justify-center pb-5 pt-5 md:pb-9">
            <p className="mb-2 text-xs">Total Amount</p>
            <p className="text-2xl text-lux-blue md:text-4xl">
              <strong>
                ₹{detailsRequiredForPayment.totalAmount.toLocaleString("en-IN")}
              </strong>
            </p>
          </section>

          <hr></hr>

          <section className="mt-2">
            <h3 className="text-base font-normal text-gray-400">
              Journery Summary
            </h3>

            <div>
              <div className="my-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">Date:</span>
                <span className="flex items-center bg-gray-100 px-4 py-1 text-sm text-gray-800">
                  <MdCalendarToday className="mr-2" />
                  {formatDate(detailsRequiredForPayment.departureDate)}
                </span>
              </div>
              <div className="my-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">Number of adults:</span>
                <span className="flex items-center bg-gray-100 px-4 py-1 text-sm text-gray-800">
                  {detailsRequiredForPayment.adults}
                </span>
              </div>
              <div className="my-2 flex items-center justify-between">
                <span className="text-sm text-gray-600">Price per person:</span>
                <span className="flex items-center bg-gray-100 px-4 py-1 text-sm text-gray-800">
                  ₹{" "}
                  {detailsRequiredForPayment.pricePerPerson.toLocaleString(
                    "en-IN",
                  )}
                  /-
                </span>
              </div>
              <hr></hr>

              {detailsRequiredForPayment.promoCode && (
                <div className="my-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600">Promo Code:</span>
                  <span className="bg-gray-100 px-4 py-1 text-sm text-green-400">
                    {detailsRequiredForPayment.promoCode}
                  </span>
                </div>
              )}
              {savings > 0 && (
                <div className="my-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600">You Save:</span>
                  <span className="bg-gray-100 px-4 py-1 text-sm text-green-400">
                    ₹ {savings.toLocaleString("en-IN")}/-
                  </span>
                </div>
              )}
            </div>
          </section>
          <hr></hr>
        </div>

        <Button
          type="submit"
          color="warning"
          onClick={() => {
            // this.onClose();
            initiatePayment();
          }}
          // isDisabled={!isFormValid}
          className="sticky bottom-0 rounded-md bg-orange-500 py-3 font-bold text-white transition-colors duration-200 hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50 md:relative"
        >
          {isPaymentLoading ? (
            <Spinner color="default" size="sm" />
          ) : (
            <span className="text-base font-normal">Pay Now</span>
          )}
        </Button>
      </div>
    </div>
  );
};

export default BookingDetails;
