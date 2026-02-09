import { IoCompassOutline } from "react-icons/io5";
import { Link } from "react-router-dom";
import React from "react";

const ErrorPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-400 to-teal-500 px-4 sm:px-6 lg:px-8">
      <div className="-mt-24 w-full max-w-md space-y-8 rounded-xl bg-white p-8 text-center shadow-2xl">
        <div>
          <h2 className="mt-6 text-6xl font-extrabold text-gray-900">
            Oops! 404
          </h2>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            Destination Not Found
          </p>
          <p className="mt-4 text-xl text-gray-600">
            Looks like you've wandered off the map!
          </p>
          <p className="text-md mt-2 text-gray-600">
            Even our expert LuxPackers couldn't pack a trip to this page.
          </p>
        </div>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex transform items-center rounded-full border border-transparent bg-indigo-600 px-6 py-3 text-lg font-medium text-white transition-all duration-300 ease-in-out hover:scale-105 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <IoCompassOutline className="mr-2 h-6 w-6" />
            Return to Home Base
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
