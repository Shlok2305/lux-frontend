import { Chip } from "@nextui-org/react";
import React from "react";

const ImageCard = ({
  image,
  altText,
  content,
  disabled = false,
  isZoomed = true,
  onClick = () => {},
}) => (
  <button
    className={`relative ${
      isZoomed ? "rounded-2xl" : "rounded-t-lg md:rounded-2xl"
    } group h-full overflow-hidden`}
    onClick={onClick}
  >
    <div className="h-full w-full overflow-hidden">
      <img
        src={image}
        alt={altText}
        className={`h-full w-full object-cover ${
          isZoomed
            ? "transition-transform duration-300 ease-in-out group-hover:scale-110"
            : ""
        }`}
      />
    </div>
    {content && (
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-2 p-4">
        {content}
      </div>
    )}
    {disabled && (
      <>
        <div className="absolute inset-0 bg-neutral-900 bg-opacity-70" />
        <Chip className="absolute left-4 top-4 bg-gray-200 text-xs text-gray-800 md:text-sm">
          Out of Stock
        </Chip>
      </>
    )}
  </button>
);

export default ImageCard;
