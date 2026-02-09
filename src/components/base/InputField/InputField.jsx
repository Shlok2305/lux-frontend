import { Input } from "@nextui-org/react";

const defaultProps = {
  type: "text",
  label: "",
  placeholder: "",
  value: "",
  onChange: () => {},
  classNames: "",
};
const InputField = ({
  type = "text",
  label = "",
  placeholder = "",
  value = "",
  onChange = () => {},
  classNames = "",
  name,
  error = "",
  ...additionalprops
}) => {
  return (
    <div
      className={`flex w-full flex-col gap-1 ${classNames && classNames.length ? classNames : ""}`}
    >
      <Input
        type={type}
        label={label}
        value={value}
        name={name}
        onChange={onChange}
        // color="success"
        isInvalid={!!error}
        radius="sm"
        size="sm"
        // colot="warning"
        classNames={{
          // input: ["bg-gray-100"],
          // innerWrapper: "bg-gray-100",
          inputWrapper: ["bg-gray-100 shadow-sm"],
        }}
        {...additionalprops}
        // variant="underlined"
        // className="description"
      />
      {error && (
        <div className="ml-2 text-xs italic text-red-500">*{error}</div>
      )}
    </div>
  );
};

export default InputField;
