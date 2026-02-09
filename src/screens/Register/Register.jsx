import Auth from "../../components/custom/Auth";

const Register = () => {
  return (
    <div className="relative flex min-h-screen w-full flex-col justify-center">
      <div className="fixed inset-0 h-full w-full">
        <video
          className="absolute left-0 top-0 h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/login-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      <div className="content-container relative z-10 flex items-center justify-center p-4 md:p-8 lg:justify-end lg:p-16">
        <Auth />
      </div>
    </div>
  );
};

export default Register;
