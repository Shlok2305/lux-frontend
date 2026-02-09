import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Image,
  Input,
} from "@nextui-org/react";
import {
  MdArrowBack,
  MdOutlineEmail,
  MdOutlineLock,
  MdVisibility,
  MdVisibilityOff,
} from "react-icons/md";
import React, { useState } from "react";
import { sendSignUpOtpToEmail, verifySignUpOtp } from "src/api/rest.js";

import { FcGoogle } from "react-icons/fc";
import luxpackersLogo from "/logo.png";
import supabase from "src/lib/supabaseClient.js";
import { useNavigate } from "react-router-dom";
import { twMerge } from "tailwind-merge";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { Toaster, toast } from "sonner";

const LoginEnums = {
  SignUp: "signup",
  SignIn: "signin",
};

const Auth = ({ classNames = "" }) => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpResendCount, setOtpResendCount] = useState(0);

  const [captchaToken, setCaptchaToken] = useState();

  const className = twMerge(
    "w-full max-w-md bg-white/90 backdrop-blur-sm",
    classNames,
  );

  const navigate = useNavigate();

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isValidOTP = (otp) => {
    const otpRegex = /^\d{6}$/;
    return otpRegex.test(otp);
  };

  const handleNext = async () => {
    if (step === 1) {
      if (isValidEmail(email)) {
        setEmailError("");
        setStep(2);
      } else {
        setEmailError("Please enter a valid email address.");
      }
    } else if (step === 2) {
      if (password === confirmPassword && password.length > 0) {
        setPasswordError("");
        let isEmailSentSuccessful = false;
        try {
          const response = await sendSignUpOtpToEmail(email, password);
          isEmailSentSuccessful = true;
        } catch (error) {
          console.log(error, "error");
          toast.info(error.response.data.message, {
            position: "bottom-center",
            classNames: {
              toast: "bg-sky-200",
              title: "text-neutral-900",
            },
          });
          // alert(error);
        }
        if (isEmailSentSuccessful) {
          setStep(3);
        }
      } else {
        setPasswordError("Passwords do not match or are empty.");
      }
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (isValidOTP(otp)) {
      setOtpError("");
      try {
        const data = await verifySignUpOtp(email, otp);
        //  if(data?.success === true){
        // navigate to / using react router
        toast("Email verified successfully, Login to your account.", {
          position: "bottom-center",
          classNames: {
            toast: "bg-green-400 border-green-400",
            title: "text-neutral-900",
          },
        });
        setStep(4);

        //  }
      } catch (error) {
        alert(error);
      }
    } else {
      setOtpError("Please enter a valid 6-digit OTP.");
    }
  };

  const handleGoogleSignIn = () => {
    console.log("Sign in with Google");
  };

  const handleResendOTP = () => {
    if (otpResendCount < 3) {
      setOtpResendCount(otpResendCount + 1);
      setOtpError("");
    } else {
      setOtpError("Too many tries, please try again later.");
    }
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <>
            <Input
              type="email"
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              startContent={
                <MdOutlineEmail className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              isInvalid={!!emailError}
              errorMessage={emailError}
            />
            <Button color="primary" onClick={handleNext} className="w-full">
              Next
            </Button>
            <Divider className="my-4" />

            <Button
              variant="flat"
              className="w-full"
              startContent={
                <FcGoogle className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              // onClick={handleGoogleSignIn}
              onClick={handleSignInWithGoogle}
            >
              Continue with Google
            </Button>

            {/* Sign Up with Google */}
            {/* <div
              id="g_id_onload"
              data-client_id={import.meta.env.VITE_GOOGLE_CLIENT_ID}
              data-context="handleSignInWithGoogle"
              data-ux_mode="popup"
              data-login_uri="localhost:5173"
              data-auto_select="true"
              data-itp_support="true"
            ></div>

            <div
              className="g_id_signin"
              data-type="standard"
              data-shape="pill"
              data-theme="filled_blue"
              data-text="continue_with"
              data-size="large"
              data-logo_alignment="left"
            ></div> */}
          </>
        );
      case 2:
        return (
          <>
            <Input
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              startContent={
                <MdOutlineLock className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              endContent={
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="focus:outline-none"
                >
                  {showPassword ? (
                    <MdVisibilityOff className="text-default-400" />
                  ) : (
                    <MdVisibility className="text-default-400" />
                  )}
                </button>
              }
              isInvalid={!!passwordError}
            />
            <Input
              type={showConfirmPassword ? "text" : "password"}
              label="Confirm Password"
              placeholder="Re-enter your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              startContent={
                <MdOutlineLock className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              endContent={
                <button
                  type="button"
                  onClick={toggleConfirmPasswordVisibility}
                  className="focus:outline-none"
                >
                  {showConfirmPassword ? (
                    <MdVisibilityOff className="text-default-400" />
                  ) : (
                    <MdVisibility className="text-default-400" />
                  )}
                </button>
              }
              isInvalid={!!passwordError}
              errorMessage={passwordError}
            />
            <div className="mt-2 flex justify-between space-x-6">
              <Button
                variant="light"
                onClick={handleBack}
                startContent={<MdArrowBack />}
                className="ml-2 flex-1"
              >
                Go Back
              </Button>
              <Button
                color="primary"
                onClick={handleNext}
                className="mr-2 flex-1"
              >
                Next
              </Button>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <Input
              type="text"
              label="OTP"
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                if (value.length <= 6) {
                  setOtp(value);
                }
              }}
              maxLength={6}
              isInvalid={!!otpError}
              errorMessage={otpError}
            />

            <Button color="primary" onClick={handleSignUp} className="w-full">
              Verify email and sign up
            </Button>
            <div className="mt-2 flex justify-between">
              <Button
                variant="light"
                onClick={handleBack}
                startContent={<MdArrowBack />}
              >
                Go Back
              </Button>
              <Button
                variant="light"
                onClick={handleResendOTP}
                disabled={otpResendCount >= 3}
              >
                Resend OTP
              </Button>
            </div>
          </>
        );

      case 4:
        return (
          <>
            <Input
              type="email"
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              startContent={
                <MdOutlineEmail className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              isInvalid={!!emailError}
              errorMessage={emailError}
            />
            <Input
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              startContent={
                <MdOutlineLock className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              endContent={
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="focus:outline-none"
                >
                  {showPassword ? (
                    <MdVisibilityOff className="text-default-400" />
                  ) : (
                    <MdVisibility className="text-default-400" />
                  )}
                </button>
              }
              isInvalid={!!passwordError}
              errorMessage={passwordError}
            />
            <HCaptcha
              sitekey="03942784-bc8c-4cea-bee8-45deb06ea8b4"
              onVerify={(token) => {
                setCaptchaToken(token);
              }}
            />
            <Button
              color="primary"
              onClick={signInWithEmailPassword}
              className="w-full"
            >
              Sign in
            </Button>
            <Divider className="my-4" />
            <Button
              variant="flat"
              className="w-full"
              startContent={
                <FcGoogle className="pointer-events-none flex-shrink-0 text-default-400" />
              }
              onClick={handleSignInWithGoogle}
            >
              Sign in with Google
            </Button>
          </>
        );
      default:
        return null;
    }
  };

  const signInWithEmailPassword = async () => {
    // validate email and password
    if (!isValidEmail(email)) {
      setEmailError("Please enter a valid email address.");
      toast.error("Please enter a valid email address.", {
        position: "bottom-center",
        classNames: {
          toast: "bg-red-400 border-red-400",
          title: "text-neutral-900",
        },
      });
      return;
    } else {
      setEmailError("");
    }

    // if (password.length === 0) {
    //   setPasswordError("Password cannot be empty.");
    //   toast.error("Password cannot be empty.", {
    //     position: "bottom-center",
    //     classNames: {
    //       toast: "bg-red-400 border-red-400",
    //       title: "text-neutral-900",
    //     },
    //   });
    //   return;
    // } else {
    //   setPasswordError("");
    // }

    if (!captchaToken) {
      toast.error("Please verify the captcha", {
        position: "bottom-center",
        classNames: {
          toast: "bg-red-400 border-red-400",
          title: "text-neutral-900",
        },
      });
      return;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
        options: {
          captchaToken,
        },
      });

      if (error) {
        toast.error(error.message, {
          position: "bottom-center",
          classNames: {
            toast: "bg-red-400 border-red-400",
            title: "text-neutral-900",
          },
        });
        throw error;
      }

      navigate("/");
    } catch (error) {
      console.error("Error signing in:", error);
      setPasswordError("Invalid email or password.");
    }
  };

  const handleSignInWithGoogle = async (response) => {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
      });
      //call bacnkend to regeister if new user
    } catch (error) {
      console.log("Cannot sign in with Google", error);
    }
  };

  return (
    <Card className={className}>
      <CardHeader className="flex flex-col items-center px-4 pb-6 pt-6">
        <Image width={100} alt="Luxpackers logo" src={luxpackersLogo} />
        <h1 className="text-center text-2xl font-bold">
          {step === 4 ? "Sign in" : "Sign up"} for Luxpackers
        </h1>
      </CardHeader>
      <CardBody className="p-8">
        <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
          {renderStep()}

          <div>
            {step === 1 ? (
              <div>
                <span>
                  Already have an account?
                  <button
                    className="cursor-pointer underline"
                    onClick={() => setStep(4)}
                  >
                    &nbsp;Sign in
                  </button>
                </span>
              </div>
            ) : null}
            {step === 4 ? (
              <div>
                <span>
                  Don&apos;t have an account?
                  <button
                    className="cursor-pointer underline"
                    onClick={() => setStep(1)}
                  >
                    &nbsp;Sign up
                  </button>
                </span>
              </div>
            ) : null}
          </div>
        </form>
      </CardBody>
    </Card>
  );
};

export default Auth;
