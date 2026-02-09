import { Checkbox } from "@nextui-org/react";
import { useState } from "react";
import InputField from "src/components/base/InputField/InputField";
import TextAreaField from "src/components/base/TextAreaField/TextAreaField";
import ButtonWithLoader from "src/components/custom/ButtonWithLoader";
import { twMerge } from "tailwind-merge";

const ProfileDetails = ({
  formData,
  handleProfileSubmit,
  handleChange,
  errors,
  isProfileUpdateLoading,
  classNames = "",
  showHappyCheckBox = false,
  profileAvatarRef,
}) => {
  const [shouldShowHappyBox, setShouldShowHappyBox] =
    useState(showHappyCheckBox);
  const [wantHappyBox, setWantHappyBox] = useState(false);
  const className = twMerge(
    "w-full bg-white p-6 rounded-lg border-small border-default-200 dark:border-default-100 border-small",
    classNames,
  );
  return (
    <div id="Profile" className={className}>
      {/* <h1 className="text-2xl font-bold mb-4 ">Profile Details</h1> */}
      <form className="space-y-4" onSubmit={handleProfileSubmit}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField
            type="text"
            label="First Name*"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            classNames="w-full"
            error={errors.firstName}
          />
          <InputField
            type="text"
            label="Last Name*"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            classNames="w-full"
            error={errors.lastName}
          />
        </div>
        <InputField
          type="email"
          label="Email*"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          classNames="w-full"
          error={errors.email}
          readOnly
        />
        <div className="grid grid-cols-3 gap-4">
          <InputField
            type="text"
            label={
              <div>
                <span className="hidden md:inline">Country Code</span>
                <span className="inline md:hidden">Code</span>
              </div>
            }
            name="countryCode"
            placeholder="Country Code"
            value="+91"
            readOnly
            classNames="w-full"
            error={errors.countryCode}
          />
          <InputField
            type="number"
            label="Phone Number*"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            classNames="col-span-2 w-full"
            error={errors.phone}
          />
        </div>
        {shouldShowHappyBox && (
          <Checkbox
            isSelected={wantHappyBox}
            onValueChange={(checked) => {
              setWantHappyBox(checked);
            }}
          >
            Yes! I would love to receive a complimentary happy box! 🎁
          </Checkbox>
        )}

        <div
          className={`overflow-hidden transition-[max-height] duration-300 ease-in-out ${
            !shouldShowHappyBox || wantHappyBox ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="mt-6 grid gap-4">
            {/* <h2 className="text-xl font-semibold mb-2">Address to be used for your complementary happy box!</h2> */}
            <TextAreaField
              type="text"
              label="Address"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              classNames=""
              error={errors.address}
            />
            <div className="grid grid-cols-3 gap-4">
              <InputField
                type="text"
                label="City"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                classNames="w-full"
                error={errors.city}
              />
              <InputField
                type="text"
                label="State"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                classNames="w-full"
                error={errors.state}
              />
              <InputField
                type="text"
                label="Pin Code"
                name="postalCode"
                placeholder="Pin Code"
                value={formData.postalCode}
                onChange={handleChange}
                classNames="w-full"
                error={errors.postalCode}
              />
            </div>
          </div>
        </div>
        {!showHappyCheckBox && (
          <ButtonWithLoader
            type="submit"
            classNames="w-full mt-4"
            color="warning"
            isLoading={isProfileUpdateLoading}
          >
            Save Changes
          </ButtonWithLoader>
        )}
      </form>
    </div>
  );
};

export default ProfileDetails;
