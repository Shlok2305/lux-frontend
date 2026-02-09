import React from "react";

const SuccessAnimation = () => {
  return (
    <div className="flex w-full items-center justify-center">
      <style>{`
        @keyframes showSuccess {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        @keyframes showSuccessWrapper {
          from { transform: scale(0); }
          to { transform: scale(1); }
        }
        @keyframes showSuccessWrapper2 {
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
        @keyframes tipInPlace {
          from {
            width: 0;
            top: 3.5em;
            left: 2.2em;
          }
          to {
            width: 2.6em;
            top: 4.6em;
            left: 2.2em;
            visibility: visible;
          }
        }
        @keyframes longInPlace {
          from {
            width: 0;
            top: 5.5em;
            left: 3.7em;
          }
          to {
            width: 4em;
            top: 4em;
            left: 3.2em;
            visibility: visible;
          }
        }
      `}</style>

      <div className="relative">
        <div
          className="invisible absolute h-32 w-32 origin-center rounded-full bg-green-600"
          style={{
            animation: "showSuccessWrapper2 2700ms ease-in-out 100ms",
            transformOrigin: "center",
          }}
        />

        <div
          className="relative flex h-32 w-32 origin-center items-center justify-center overflow-hidden rounded-full bg-green-200"
          style={{
            animation: "showSuccess 700ms ease-in-out",
            transformOrigin: "center",
          }}
        >
          <div
            className="m-auto h-32 w-32 rounded-full bg-green-600"
            style={{
              animation: "showSuccessWrapper 1200ms ease-in-out 300ms",
              transformOrigin: "center",
            }}
          />

          <div
            className="invisible absolute h-4 rounded-lg bg-green-100"
            style={{
              width: "2.4em",
              top: "4.1em",
              left: "1.7em",
              transform: "rotate(45deg)",
              animation: "tipInPlace 200ms ease-in-out 1200ms forwards",
            }}
          />

          <div
            className="invisible absolute h-4 rounded-lg bg-green-100"
            style={{
              width: "4em",
              top: "4em",
              left: "2.75em",
              transform: "rotate(-45deg)",
              animation: "longInPlace 140ms ease-in-out 1540ms forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default SuccessAnimation;
