import React from "react";

const FailureAnimation = () => (
  <div className="flex items-center justify-center">
    <div className="relative">
      <div
        className="absolute h-32 w-32 rounded-full bg-red-500"
        style={{
          animation: "ripple 2.7s ease-in-out",
          opacity: 0,
          visibility: "hidden",
          transform: "scale(1.8)",
        }}
      />
      <div
        className="relative h-32 w-32 overflow-hidden rounded-full bg-red-100"
        style={{
          animation: "scaleIn 0.7s ease-in-out",
        }}
      >
        <div
          className="absolute inset-0 m-auto h-32 w-32 rounded-full bg-red-500"
          style={{
            animation: "scaleIn 1.2s ease-in-out",
            animationDelay: "300ms",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="invisible absolute h-3 w-16 origin-center rotate-45 rounded-lg bg-white"
            style={{
              animation: "leftLine 0.2s ease-in-out forwards",
              animationDelay: "1.2s",
            }}
          />
          <div
            className="invisible absolute h-3 w-16 origin-center -rotate-45 rounded-lg bg-white"
            style={{
              animation: "rightLine 0.2s ease-in-out forwards",
              animationDelay: "1.4s",
            }}
          />
        </div>
      </div>
    </div>
    <style>{`
      @keyframes scaleIn {
        from {
          transform: scale(0);
        }
        to {
          transform: scale(1);
        }
      }

      @keyframes ripple {
        from {
          transform: scale(0);
          visibility: visible;
          opacity: 1;
        }
        to {
          transform: scale(1.8);
          opacity: 0;
        }
      }

      @keyframes leftLine {
        from {
          width: 0;
          visibility: hidden;
        }
        to {
          width: 4rem;
          visibility: visible;
        }
      }

      @keyframes rightLine {
        from {
          width: 0;
          visibility: hidden;
        }
        to {
          width: 4rem;
          visibility: visible;
        }
      }
    `}</style>
  </div>
);

export default FailureAnimation;
