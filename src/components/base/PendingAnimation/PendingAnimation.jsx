import React from "react";

const PendingAnimation = () => (
  <div className="flex items-center justify-center">
    <div className="relative">
      <div
        className="invisible absolute h-32 w-32 scale-150 rounded-full bg-orange-500 opacity-0"
        style={{
          animation: "ripple 2.7s ease-in-out",
        }}
      />
      <div
        className="relative h-32 w-32 scale-0 overflow-hidden rounded-full bg-orange-100"
        style={{
          animation: "scaleIn 0.7s ease-in-out forwards",
        }}
      >
        <div
          className="absolute inset-0 m-auto h-32 w-32 scale-0 rounded-full bg-orange-500"
          style={{
            animation: "scaleIn 1.2s ease-in-out forwards",
            animationDelay: "300ms",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div
            className="invisible h-14 w-4 rounded-xl bg-white"
            style={{
              animation: "exclamationLine 0.2s ease-in-out forwards",
              animationDelay: "1.2s",
            }}
          />
          <div
            className="invisible h-4 w-4 rounded-full bg-white"
            style={{
              animation: "exclamationDot 0.2s ease-in-out forwards",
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

      @keyframes exclamationLine {
        from {
          height: 0;
          visibility: hidden;
        }
        to {
          height: 3.5rem;
          visibility: visible;
        }
      }

      @keyframes exclamationDot {
        from {
          transform: scale(0);
          visibility: hidden;
        }
        to {
          transform: scale(1);
          visibility: visible;
        }
      }
    `}</style>
  </div>
);

export default PendingAnimation;
