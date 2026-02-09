import "./App.css";

import {
  Route,
  Routes,
  useHref,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Suspense, lazy } from "react";

import ErrorBoundary from "../components/custom/ErrorBoundry";
import Loader from "../components/custom/Loader/index.jsx";
import { NextUIProvider } from "@nextui-org/react";
import ProtectedRoute from "./ProtectedRoute";
import { Toaster } from "sonner";

const Register = lazy(() => import("../screens/Register/index.js"));
const Profile = lazy(() => import("../screens/Profile/index.js"));
const ContactUs = lazy(() => import("../screens/ContactUs/index.js"));
const PackagePage = lazy(() => import("../screens/PackagePage/index.js"));
const CountryPage = lazy(() => import("../screens/CountryPage/index.js"));
const EventPage = lazy(() => import("../screens/EventPage/index.js"));
const Header = lazy(() => import("../components/custom/Header/index.jsx"));
const Footer = lazy(() => import("../components/custom/Footer/index.jsx"));
const Home = lazy(() => import("../screens/Home/Home.jsx"));
const ErrorPage = lazy(() => import("../screens/ErrorPage/index.js"));

const logErrorToService = (error, errorInfo) => {
  // Send error details to an external service
  console.error("Logging error to service:", error, errorInfo);
};

function App() {
  const isHome = useLocation().pathname === "/";
  const navigate = useNavigate();

  return (
    <NextUIProvider navigate={navigate} useHref={useHref}>
      <div className="fixed inset-0 h-full w-full">
        <div className="h-full w-full overflow-y-auto overscroll-y-none">
          <div
            className={`App relative inset-0 bg-black ${
              isHome
                ? 'bg-[url("/Mobilemain.png")] bg-contain bg-no-repeat lg:bg-[url("/hero.png")]'
                : "lux-app-container"
            }`}
          >
            <Header />
            <Toaster />

            <div className="app-container">
              <ErrorBoundary
                fallback={<h1>Oops! Something went wrong.</h1>}
                logError={logErrorToService}
              >
                <Suspense fallback={<Loader />}>
                  <Routes>
                    <Route path="/" element={<Home />} exact />
                    <Route path="/register" element={<Register />} exact />
                    <Route path="contact-us" element={<ContactUs />} exact />
                    <Route
                      path="/countries/:country/:package"
                      element={<PackagePage />}
                      exact
                    />
                    <Route
                      path="countries/:country"
                      element={<CountryPage />}
                      exact
                    />
                    <Route
                      path="/events/:event"
                      element={<EventPage />}
                      exact
                    />
                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      }
                      exact
                    />
                    <Route path="/not-found" element={<ErrorPage />} exact />
                    <Route path="*" element={<ErrorPage />} />
                  </Routes>
                </Suspense>
              </ErrorBoundary>
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </NextUIProvider>
  );
}

export default App;
