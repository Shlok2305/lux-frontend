import InputField from "src/components/base/InputField/InputField";
import TextAreaField from "src/components/base/TextAreaField/TextAreaField";
import { useState } from "react";
import ButtonWithLoader from "src/components/custom/ButtonWithLoader";
import Table from "../../../../components/base/Table";
import useFetchUserBookingDetails from "../../../../hooks/useFetchUserBookingDetails";
import { RazorpayEventMapping } from "src/constants/razorpayEnums";
import { Button } from "@nextui-org/react";
import { initializeRazorpay, loadRazorPay } from "../../../../lib/razorpay";
import { toast } from "sonner";

const BookingDetails = ({ userId }) => {
  const [isPaymentLoading, setIsPaymentLoading] = useState(false);
  const { data: bookingDetails, isLoading } =
    useFetchUserBookingDetails(userId);
  if (isLoading) return <div>Loading...</div>;
  // amount, amount_paid, amount_due, status, package_type, package_date, send_happy_package, booking_reference_number, order_id, actions these are the fields in bookingDetails

  const handleRazorPayResponse = async (response) => {
    try {
      alert("Done");
    } catch (error) {}
  };

  const handleRazorPayFailures = (data) => {
    toast.error("Payment Failed", {
      position: "bottom-center",
      classNames: {
        toast: "bg-red-400 border-red-400",
        title: "text-neutral-900",
      },
    });
  };
  const initiatePayment = async (orderId, amount, packageId) => {
    await loadRazorPay();
    try {
      setIsPaymentLoading(true);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount, // amount in the smallest currency unit(paisa), BUT while creating order, it was updated to rupiya, and stired as rupiya. So no need conversion neeeded here.
        currency: "INR",
        name: "LuxPackers",
        description: `Payment for ${packageId} for user ${userId}`,
        order_id: orderId,
        handler: (response) => handleRazorPayResponse(response),
        prefill: {
          //Update once the profile is integrated
          name: "",
          email: "",
          contact: "",
        },
        modal: {
          ondismiss: (data) => handleRazorPayFailures(data),
        },
        notes: {
          mission: "LuxPackers - A unit of Travel with Vision!",
        },
        theme: {
          color: "#F37254",
        },
      };

      initializeRazorpay(options, handleRazorPayFailures);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPaymentLoading(false);
    }
  };
  const columns = [
    {
      key: "amount",
      label: "Amount",
    },
    {
      key: "amount_paid",
      label: "Amount Paid",
    },
    {
      key: "amount_due",
      label: "Amount Due",
    },
    {
      key: "status",
      label: "Status",
    },
    {
      key: "package_type",
      label: "Package Type",
    },
    {
      key: "package_date",
      label: "Package Date",
    },
    {
      key: "send_happy_package",
      label: "Send Happy Package",
    },
    // {
    //   key: "booking_reference_number",
    //   label: "Booking Reference Number",
    // },
    // {
    //   key: "order_id",
    //   label: "Order Id",
    // },
    {
      key: "actions",
      label: "Actions",
    },
  ];

  let rows = [];
  if (bookingDetails.data && bookingDetails.data.length > 0) {
    rows = bookingDetails.data.map((booking) => ({
      key: booking.booking_reference_number,
      amount: new Intl.NumberFormat("en-IN").format(booking.amount),
      amount_paid: new Intl.NumberFormat("en-IN").format(booking.amount_paid),
      amount_due: new Intl.NumberFormat("en-IN").format(booking.amount_due),
      status: booking.status,
      package_type: booking.package_type,
      package_date: new Date(booking.package_date).toDateString(),
      send_happy_package: booking.send_happy_package ? "Yes" : "No",
      // booking_reference_number: booking.booking_reference_number,
      // order_id: booking.order_id,
      actions:
        RazorpayEventMapping[booking.status] !== RazorpayEventMapping.Paid ? (
          <ButtonWithLoader
            onClick={() =>
              initiatePayment(
                booking.order_id,
                booking.amount,
                booking.package_id,
              )
            }
            isLoading={isPaymentLoading}
          >
            Pay Now
          </ButtonWithLoader>
        ) : (
          "Payment completed"
        ),
    }));
  }

  return <Table columns={columns} rows={rows}></Table>;
};
export default BookingDetails;
