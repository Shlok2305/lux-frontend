import { twMerge } from "tailwind-merge";
import "./Loader.css";

const Loader = ({ classNames }) => {
  const className = twMerge(
    "route-loader-container mt-[-80px] flex min-h-screen w-full flex-col items-center justify-center",
    classNames,
  );
  return (
    <div className={className}>
      {/* <span className="relative w-24 h-24 transform rotate-[165deg]">
        <span className="absolute top-1/2 left-1/2 block w-8 h-8 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-[2s_ease_0s_infinite_normal_none_running_react-spinners-HashLoader-before]"></span>
        <span className="absolute top-1/2 left-1/2 block w-8 h-8 rounded-full transform -translate-x-1/2 -translate-y-1/2 animate-[2s_ease_0s_infinite_normal_none_running_react-spinners-HashLoader-after]"></span>
      </span> */}
      <div className="route-loader"></div>
    </div>
  );
};

export default Loader;
