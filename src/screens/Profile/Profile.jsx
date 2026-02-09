import ProfileDetails from "../../components/custom/ProfileDetails";
import UserContext from "../../context/UserContext";
import { useFetchUserProfile } from "src/api/hooks";

import { useContext, useEffect, useRef, useState } from "react";
import { CgProfile } from "react-icons/cg";
import { MdLogout, MdManageAccounts } from "react-icons/md";
import { useNavigate, useSearchParams } from "react-router-dom";
import supabase from "src/lib/supabaseClient.js";
import { updateUserProfile } from "../../api/rest";
import "./Profile.css";
import BookingDetails from "./components/BookingDetails/BookingDetails";
import { Image } from "@nextui-org/react";
import { toast } from "sonner";

const ProfileTabs = {
  PROFILE: "profile",
  BOOKINGS: "bookings",
};

const TabDetails = {
  [ProfileTabs.PROFILE]: {
    title: "Profile Details",
    description: "Update your profile details",
    startContent: <CgProfile size={20} />,
  },
  [ProfileTabs.BOOKINGS]: {
    title: "Past Bookings",
    description: "View your booking history",
    startContent: <MdManageAccounts size={20} />,
  },
};

const Profile = () => {
  const [errors, setErrors] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(() =>
    searchParams.get("tab") === "profile"
      ? ProfileTabs.PROFILE
      : ProfileTabs.BOOKINGS,
  );
  // const [activeTab, setActiveTab] = useState(ProfileTabs.PROFILE);

  // console.log(tab, "tab");
  const profileAvatarRef = useRef(null);
  const userId = useContext(UserContext);
  const navigate = useNavigate();
  const {
    data: { data: userData },
  } = useFetchUserProfile(userId);
  const [formData, setFormData] = useState({
    firstName: userData?.first_name || "",
    lastName: userData?.last_name || "",
    email: userData?.email || "",
    address: userData?.address || "",
    phone: userData?.phone || "",
    postalCode: userData?.postal_code || "",
    city: userData?.city || "",
    state: userData?.state || "",
    country: userData?.country || "",
    sendHappyPackage: userData?.sendHappyPackage || "",
    profile_avatar: userData?.profile_avatar || "",
  });
  const [isProfileUpdateLoading, setIsProfileUpdateLoading] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    let updatedValue;
    if (name === "profile_avatar") {
      updatedValue = e.target.files[0];
    } else {
      updatedValue = value;
    }
    setFormData((prevData) => ({
      ...prevData,
      [name]: updatedValue,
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

  const validate = () => {
    const newErrors = {};
    if (!formData.firstName) newErrors.firstName = "First Name is required";
    if (!formData.lastName) newErrors.lastName = "Last Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.phone) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Phone Number is invalid";
    }
    // pincode can be either empty or, it has to be 6 digits
    if (formData.postalCode && !/^\d{6}$/.test(formData.postalCode)) {
      newErrors.postalCode = "Postal Code is invalid";
    }

    return newErrors;
  };

  const useProfileSubmit = async (e) => {
    e.preventDefault();
    setIsProfileUpdateLoading(true);
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsProfileUpdateLoading(false);
      return;
    }
    const payload = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      address: formData.address,
      phone: formData.phone,
      postal_code: formData.postalCode,
      city: formData.city,
      state: formData.state,
      country: formData.country,
      send_happy_package: formData.sendHappyPackage,
      // profile_avatar: formData.profile_avatar,
    };
    const happyBoxAddressData = [
      "address",
      "postal_code",
      "city",
      "state",
      "country",
    ];
    const filteredPayload = Object.fromEntries(
      Object.entries(payload).filter(([key, value]) => {
        if (happyBoxAddressData.includes(key)) {
          return true;
        } else if (value === "") {
          return false;
        } else {
          return true;
        }
      }),
    );
    try {
      await updateUserProfile({
        userId,
        payload: filteredPayload,
      });
      toast.success("Profile updated successfully", {
        position: "bottom-center",
        classNames: {
          toast: "bg-green-400 border-green-400",
          title: "text-neutral-900",
        },
      });
    } catch (error) {
      console.error("Error updating user profile:", error);
    } finally {
      setIsProfileUpdateLoading(false);
    }
  };

  const logOut = async () => {
    let isLogOutError = false;

    try {
      const data = await supabase.auth.signOut();
    } catch (error) {
      isLogOutError = true;
    } finally {
      if (!isLogOutError) {
        navigate("/");
      }
    }
  };

  const handleListAction = (key) => {
    switch (key) {
      case ProfileTabs.PROFILE:
        setSearchParams({ tab: "profile" });
        setActiveTab(ProfileTabs.PROFILE);
        break;
      case ProfileTabs.BOOKINGS:
        setSearchParams({ tab: "bookings" });
        setActiveTab(ProfileTabs.BOOKINGS);
        break;
      case ProfileTabs.LOGOUT:
        logOut();
        break;
      default:
        break;
    }
  };
  console.log(formData, "before", userData?.email || "", userData);
  return (
    <div className="mt-8 flex min-h-screen w-full flex-col items-center gap-6 p-4">
      <div className="grid w-full max-w-7xl grid-cols-12 grid-rows-9 gap-4">
        {/* <div className="flex justify-between md:w-11/12 xl:w-[1200px]"> */}
        <div className="col-span-12 row-span-3 bg-white sm:col-span-6 md:col-span-3 lg:row-span-3">
          <div className="flex w-full flex-col items-center justify-center rounded-small border-small border-default-200 px-2 py-4 dark:border-default-100">
            <Image
              src={userData?.profile_avatar}
              fallbackSrc="/profile/default_avatar.svg"
              alt="Profile"
              isBlurred
              // width={150}
              classNames={{
                wrapper:
                  "max-36 rounded-t-lg bg-contain bg-no-repeat aspect-square mt-2 mb-6",
              }}
            />
            <div className="flex w-full flex-col gap-y-2">
              {Object.entries(TabDetails).map(([key, value]) => (
                <button
                  key={key}
                  className={`flex w-full cursor-pointer items-center justify-start gap-4 rounded-md px-4 py-3 hover:bg-default-100 ${
                    activeTab === key ? "bg-slate-200 dark:bg-slate-300" : ""
                  }`}
                  onClick={() => handleListAction(key)}
                >
                  <div className="flex items-center gap-4">
                    {value.startContent}
                    <span className="font-semibold">{value.title}</span>
                  </div>
                </button>
              ))}
              <button
                className="flex w-full cursor-pointer items-center justify-start gap-4 rounded-md p-4 text-danger hover:bg-danger-100"
                onClick={() => handleListAction(ProfileTabs.LOGOUT)}
              >
                <div className="flex items-center gap-4">
                  <MdLogout size={20} />
                  <span className="font-semibold">Logout</span>
                </div>
              </button>
            </div>
          </div>
        </div>
        <div className="col-span-12 row-span-6 sm:col-span-6 sm:row-span-6 md:col-span-9 md:col-start-4 lg:row-span-8">
          {activeTab === ProfileTabs.PROFILE && (
            <ProfileDetails
              errors={errors}
              handleChange={handleChange}
              formData={formData}
              handleProfileSubmit={useProfileSubmit}
              isProfileUpdateLoading={isProfileUpdateLoading}
              profileAvatarRef={profileAvatarRef}
            />
          )}
          {activeTab === ProfileTabs.BOOKINGS && (
            <div className="flex flex-col gap-4">
              <BookingDetails userId={userId} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
