import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { Image, Link } from "@nextui-org/react";

import { FaXTwitter } from "react-icons/fa6";
import React from "react";
import luxpackersLogo from "/golden-white-logo.png";

const EmailLink = () => {
  const handleEmailClick = (e) => {
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
      return; // Let the href handle mobile devices
    }

    e.preventDefault(); // Prevent href only for desktop
    window.open(
      "https://mail.google.com/mail/u/0/?fs=1&to=associates.fulcrum@gmail.com&su=Inquiry%20for%20Website%20Development&tf=cm",
      "_blank",
    );
  };

  return (
    <Link
      href="mailto:associates.fulcrum@gmail.com?subject=Inquiry%20for%20Website%20Development"
      onClick={handleEmailClick}
      className="text-sm"
    >
      Fulcrum Associates.
    </Link>
  );
};

const Footer = () => {
  return (
    <footer className="absolute w-full bg-black py-12 text-white">
      <div className="container mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-2 items-center gap-8 md:grid-cols-4">
          <div>
            <div className="mb-8">
              <Image
                alt="Luxpackers logo"
                src={luxpackersLogo}
                className="h-12 h-24 w-auto"
                disableSkeleton
              />
            </div>
            <p>twv@luxpackers.com</p>
            <p>+91 79824 71691</p>
            <div className="mt-4 flex space-x-8">
              <Link
                href="#"
                aria-label="Facebook"
                className="text-white hover:text-gray-300"
              >
                <FaFacebookF size={20} />
              </Link>
              <Link
                href="#"
                aria-label="Instagram"
                className="text-white hover:text-gray-300"
              >
                <FaInstagram size={20} />
              </Link>
              <Link
                href="#"
                aria-label="Twitter"
                className="text-white hover:text-gray-300"
              >
                <FaXTwitter size={20} />
              </Link>
            </div>
          </div>

          <div>
            <h6 className="mb-2 text-lg font-semibold text-gray-600">
              Company
            </h6>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Packages
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="mb-2 text-lg font-semibold text-gray-600">Legal</h6>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="mb-2 text-lg font-semibold text-gray-600">
              Get in Touch
            </h6>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Report an Issue
                </Link>
              </li>
              <li>
                <Link href="#" className="text-white hover:text-gray-300">
                  Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-700 pt-8">
          <p className="text-sm">
            Made with ❤️ in India, by <EmailLink />
          </p>
          <p className="mt-4 text-sm">
            © Luxpackers {new Date().getFullYear()} • All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
