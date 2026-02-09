import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Spinner,
} from "@nextui-org/react";
import React, { Suspense, useEffect } from "react";

import { generateOrderId } from "src/api/rest";
import Loader from "src/components/custom/Loader";
import {
  initializeRazorpay,
  loadRazorPay,
  unloadRazorPay,
} from "src/lib/razorpay.js";
import LuxModal from "src/components/custom/LuxModal";
import BookingDetails from "../BookingDetails";
import { verifyRazorpayPaymentStatus } from "src/api/rest";
import { toast } from "sonner";
import SuccessAnimation from "src/components/base/SuccessAnimation";
import PendingAnimation from "src/components/base/PendingAnimation";
import FailureAnimation from "src/components/base/FailureAnimation";

const PackageTypeMapping = {
  SOLO: "SOLO",
  GROUP: "GROUP",
};

const PaymentModalStatus = {
  INITIATED: "INITIATED",
  SUCCESS: "SUCCESS",
  FAILED: "FAILED",
  CANCELLED: "CANCELLED",
};

const PaymentModal = ({
  isOpen,
  onOpenChange,
  detailsRequiredForPayment,
  packageId,
  userId,
  isSoloTrip,
  departureData,
  paymentOnOpen,
  ...rest
}) => {
  const [showFailureModal, setShowFailureModal] = React.useState(false);
  const [paymentStatus, setPaymentStatus] = React.useState(
    PaymentModalStatus.INITIATED,
  );
  const [isPaymentLoading, setIsPaymentLoading] = React.useState(false);

  //get logged in users id from supabase

  useEffect(() => {
    /**
     * Razorpay unload script is not working as of now. Fix later
     */
    if (isOpen) {
      const loadRazorPayAsync = async () => {
        await loadRazorPay();
      };
      loadRazorPayAsync();
    } else {
      unloadRazorPay();
    }
    return () => {
      unloadRazorPay();
    };
  }, [isOpen]);

  const handleRazorPayFailures = (data) => {
    console.log("here???????");
    setPaymentStatus(PaymentModalStatus.FAILED);
    paymentOnOpen(true);
  };

  const initiatePayment = async () => {
    try {
      setIsPaymentLoading(true);
      const { orderId, amount } = await getOrderIdForRazorPay();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: amount, // amount in the smallest currency unit(paisa), BUT while creating order, it was updated to rupiya, and stired as rupiya. So no need conversion neeeded here.
        currency: "INR",
        name: "LuxPackers",
        description: `${packageId}---${userId}`,
        order_id: orderId,
        handler: async function (response) {
          console.log(response, "hmmmmm?");
          let res = await handleRazorPayResponse(response);
        },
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
      const onRazorpayModalOpenActions = (e) => {
        onOpenChange(e);
        setIsPaymentLoading(false);
      };

      initializeRazorpay(
        options,
        handleRazorPayFailures,
        onRazorpayModalOpenActions,
      );
    } catch (error) {
      setPaymentStatus(PaymentModalStatus.FAILED);
      console.log(error);
      setIsPaymentLoading(false);
    }
  };

  const handleRazorPayResponse = async (response) => {
    console.log(response, "success>?");
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
      response;
    try {
      console.log(razorpay_payment_id, razorpay_order_id, razorpay_signature);
      // make the api call to verify the payment
      const statusResponse = await verifyRazorpayPaymentStatus({
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
      });
      console.log(statusResponse);
      if (statusResponse.status === "success") {
        setPaymentStatus(PaymentModalStatus.SUCCESS);
        paymentOnOpen(true);
        toast.success("Payment Successful", {
          position: "bottom-center",
          classNames: {
            toast: "bg-green-400 border-green-400",
            title: "text-neutral-900",
          },
        });
      } else {
        setPaymentStatus(PaymentModalStatus.FAILED);
        onOpenChange(true);

        toast.error("Payment Failed", {
          position: "bottom-center",
          classNames: {
            toast: "bg-red-400 border-red-400",
            title: "text-neutral-900",
          },
        });
      }
    } catch (error) {
      console.log(error, "error");
    }
  };

  const getOrderIdForRazorPay = async () => {
    // make the api call and the method generateOrderId. it takes 3 params queryKey, queryFn and config
    if (!userId) {
      toast.warning("Please login to continue", {
        position: "bottom-center",
        classNames: {
          toast: "bg-yellow-400 border-yellow-400",
          title: "text-neutral-900",
        },
      });
      return;
    }

    if (!packageId) {
      toast.warning("Please select a package to continue", {
        position: "bottom-center",
        classNames: {
          toast: "bg-yellow-400 border-yellow-400",
          title: "text-neutral-900",
        },
      });
      return;
    }
    try {
      const response = await generateOrderId({
        packageId,
        userId,
        packageType: isSoloTrip
          ? PackageTypeMapping.SOLO
          : PackageTypeMapping.GROUP,
        packageDate: departureData.formattedDate,
      });

      return response.data;
    } catch (error) {
      console.log(error, "error");
      toast.error(error?.response?.data?.message || error.message, {
        position: "bottom-center",
        classNames: {
          toast: "bg-red-400 border-red-400",
          title: "text-neutral-900",
        },
      });
    }
  };

  console.log(paymentStatus, isOpen, "paymentStatus");
  switch (paymentStatus) {
    case PaymentModalStatus.INITIATED:
      return (
        <LuxModal
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          onAction={initiatePayment}
          modalSize="5xl"
          // title="Let's Make This Trip Real!"
          showFooter={false}
          showHeader={false}
          bodyContent={
            <Suspense fallback={<Loader classNames="min-h-96 mt-0" />}>
              <BookingDetails
                detailsRequiredForPayment={detailsRequiredForPayment}
                userId={userId}
                initiatePayment={initiatePayment}
                isPaymentLoading={isPaymentLoading}
              />
            </Suspense>
          }
          actionLabel={"Pay Now"}
        />
      );
    case PaymentModalStatus.FAILED:
      return (
        <LuxModal
          isOpen={isOpen}
          onOpenChange={(e) => {
            onOpenChange(e);
            setPaymentStatus(PaymentModalStatus.INITIATED);
          }}
          onAction={initiatePayment}
          bodyContent={
            <div className="flex h-56 items-center justify-center">
              <FailureAnimation />
            </div>
          }
          title="Please try again"
          actionLabel={
            isPaymentLoading ? (
              <Spinner color="default" size="sm" />
            ) : (
              <span className="text-sm font-normal"> Retry</span>
            )
          }
        />
      );
    case PaymentModalStatus.SUCCESS:
      return (
        <LuxModal
          isOpen={isOpen}
          onOpenChange={(e) => {
            onOpenChange(e);
            setPaymentStatus(PaymentModalStatus.INITIATED);
          }}
          onAction={initiatePayment}
          modalSize=""
          title="Trip just got real!"
          showFooter={false}
          bodyContent={
            <div className="flex h-56 items-center justify-center pb-16 md:pb-0">
              <SuccessAnimation />
            </div>
          }
        />
      );

    default:
      return null;
  }
};

export default PaymentModal;
