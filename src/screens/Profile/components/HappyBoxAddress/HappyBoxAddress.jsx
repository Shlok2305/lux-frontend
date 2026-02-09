import InputField from "src/components/base/InputField/InputField";
import TextAreaField from "src/components/base/TextAreaField/TextAreaField";
import { useState } from "react";
const HappyBoxAddress = ({ formData, handleSubmit, handleChange, errors }) => {
  return (
    <div
      id="Account"
      className="w-full max-w-3xl rounded-lg bg-white p-6 shadow"
    >
      <h1 className="mb-4 text-2xl font-bold">Happy Box Address</h1>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="mt-6 grid gap-4">
          {/* <h2 className="text-xl font-semibold mb-2">Address to be used for your complementary happy box!</h2> */}
          <TextAreaField
            type="text"
            label="Address"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            classNames="w-full md:col-span-2 h-24"
            error={errors.address}
          />
          <InputField
            type="text"
            label="Pin Code"
            name="pinCode"
            placeholder="Pin Code"
            value={formData.pinCode}
            onChange={handleChange}
            classNames="w-full"
            error={errors.pinCode}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  );
};

export default HappyBoxAddress;
