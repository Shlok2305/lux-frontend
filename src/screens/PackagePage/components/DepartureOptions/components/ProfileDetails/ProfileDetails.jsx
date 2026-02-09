import { Checkbox, Tooltip } from "@nextui-org/react";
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
}) => {
  const [addHappyBox, setAddHappyBox] = useState(false);
  return (
    <div
      id="Profile"
      className="w-full rounded-lg border-small border-none border-default-200 bg-white p-0 shadow-none dark:border-default-100"
    >
      <form onSubmit={handleProfileSubmit}>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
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
          <div className="relative grid grid-cols-3 gap-4">
            <InputField
              type="text"
              label="Code*"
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
        </div>

        <div
          className={`mt-8 overflow-hidden transition-[max-height] duration-300 ease-in-out`}
        >
          <Checkbox
            isSelected={addHappyBox}
            size="sm"
            color="warning"
            onValueChange={(checked) => {
              setAddHappyBox(checked);
            }}
          >
            <span className="text-xs">
              Yes! I would love to receive a complimentary happy box! 🎁
            </span>
          </Checkbox>
          <div className="mt-2 grid gap-4">
            <TextAreaField
              type="text"
              label="Address*"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              classNames=""
              error={errors.address}
              isDisabled={!addHappyBox}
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
                isDisabled={!addHappyBox}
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
                isDisabled={!addHappyBox}
              />
              <InputField
                type="text"
                label="Pin Code*"
                name="postalCode"
                placeholder="Pin Code"
                value={formData.postalCode}
                onChange={handleChange}
                classNames="w-full"
                error={errors.postalCode}
                isDisabled={!addHappyBox}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProfileDetails;
