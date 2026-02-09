const loadScript = (src, id) => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.id = id;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
};

/**
 * Loads the Razorpay SDK script.
 * @returns {Promise<boolean>} True if the script loaded successfully, false otherwise.
 */
const loadRazorPay = async () => {
  const res = await loadScript(
    "https://checkout.razorpay.com/v1/checkout.js",
    "razorpay-sdk",
  );
  if (!res) {
    triggerToast("Razorpay SDK failed to load. Are you online?", "error");
    return false;
  } else {
    console.log("Razorpay SDK loaded successfully");
    return true;
  }
};

/**
 * Unloads the Razorpay SDK script.
 */
const unloadRazorPay = () => {
  const script = document.getElementById("razorpay-sdk");
  if (script) {
    document.head.removeChild(script);
    console.log("Razorpay SDK unloaded successfully");
  } else {
    console.log("Razorpay SDK script not found");
  }
};

/**
 * Initializes and opens a Razorpay payment window.
 * @param {Object} options - Configuration options for Razorpay.
 */
const initializeRazorpay = (
  options,
  handleRazorPayFailures,
  additionalProcessing = () => {},
) => {
  try {
    if (typeof window.Razorpay === "undefined") {
      console.error("Razorpay SDK not loaded");
      return;
    }

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", handleRazorPayFailures);
    rzp.open();
    additionalProcessing();
  } catch (error) {
    console.error(error);
    handleRazorPayFailures();
  }
};

export { initializeRazorpay, loadRazorPay, unloadRazorPay };
