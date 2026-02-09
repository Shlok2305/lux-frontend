import { Textarea } from "@nextui-org/input";
const defaultProps = {
  type: "text",
  label: "",
  placeholder: "",
  value: "",
  onChange: () => {},
  classNames: "",
};
const TextAreaField = ({
  type = "text",
  label = "Address",
  name = "address",
  placeholder = "Address",
  value = "",
  onChange = () => {},
  classNames = "w-full md:col-span-2 h-24",
  error = "",
  isDisabled = false,
}) => {
  return (
    <div
      className={`flex w-full flex-col gap-1 ${classNames && classNames.length ? classNames : ""}`}
    >
      <Textarea
        type={type}
        label={label}
        name={name}
        value={value}
        onChange={onChange}
        // variant="outline"
        isInvalid={!!error}
        isDisabled={isDisabled}
      />
      {error && (
        <div className="ml-2 text-xs italic text-red-500">*{error}</div>
      )}
    </div>
  );
};

export default TextAreaField;
