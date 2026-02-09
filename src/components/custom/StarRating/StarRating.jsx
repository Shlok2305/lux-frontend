import React from "react";

const Star = ({ fill }) => {
  return (
    <svg className="h-3 w-3 text-yellow-400 md:h-4 md:w-4" viewBox="0 0 24 24">
      <defs>
        <linearGradient id={`starGrad${fill}`}>
          <stop offset={`${fill * 100}%`} stopColor="currentColor" />
          <stop
            offset={`${fill * 100}%`}
            stopColor="transparent"
            stopOpacity="1"
          />
        </linearGradient>
      </defs>
      <path
        fill={`url(#starGrad${fill})`}
        stroke="currentColor"
        strokeWidth="1"
        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
      />
    </svg>
  );
};

const StarRating = ({ title, rating, titleClassName = "" }) => {
  const safeRating = Math.min(5, Math.max(0, rating));

  return (
    <div className="flex flex-col items-start">
      {title && <h2 className={`${titleClassName}`}>{title}</h2>}
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((starNumber) => (
          <Star
            key={starNumber}
            fill={Math.max(0, Math.min(1, safeRating - starNumber + 1))}
          />
        ))}
        <span className="ml-1 text-sm font-semibold md:ml-2">
          {safeRating.toFixed(1)}/5
        </span>
      </div>
    </div>
  );
};

export default StarRating;
