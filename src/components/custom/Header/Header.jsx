import {
  Avatar,
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
  Image,
  Link,
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@nextui-org/react";
import { useLocation, useNavigate } from "react-router-dom";
import { Link as RouterLink } from "react-router-dom";

import { MdExpandMore } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import baliBestHeroImage from "/vietnam-hero-gallery.png";
import baliHeroImage from "/bali-country-hero.jpg";
import baliKomodoHeroImage from "/crystal-bay-beach.jpg";
import birMusicHeroImage from "/bir-billing-icon.png";
import luxpackersLogoBlue from "/logo.png";
import luxpackersLogoWhite from "/golden-white-logo.png";
import vietnamHeroImage from "/vietnam-country-hero.jpg";
import { useAuth } from "../../../hooks/useAuth";

const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, userAvatar, userEmail, logOutUser } = useAuth();

  const dropdownItemClasses = "py-2 px-4 rounded-lg hover:bg-gray-100";
  const dropdownMenuClasses = "bg-white rounded-xl p-2 w-full";

  const isHome = useLocation().pathname === "/";
  const isRegister = useLocation().pathname === "/register";
  const routerLocation = useLocation();
  const navigationTextColor =
    isHome || isRegister ? "text-white" : "text-black";
  const luxpackersLogo =
    isHome || isRegister ? luxpackersLogoWhite : luxpackersLogoBlue;
  const luxpackersLogoClass = isHome || isRegister ? "h-28" : "h-12";

  const handleProfileActions = async (key) => {
    if (key === "logout") {
      let redirectLocation = routerLocation.pathname;
      if (redirectLocation === "/profile") {
        redirectLocation = "/register";
      }
      logOutUser(redirectLocation);
    } else if (key === "login") {
      navigate("/register");
    }
  };

  const menuItems = [
    {
      label: "Countries",
      items: [
        {
          key: "vietnam",
          label: "Vietnam",
          image: vietnamHeroImage,
          path: "countries/vietnam",
        },
        {
          key: "bali",
          label: "Bali",
          image: baliHeroImage,
          path: "countries/bali",
        },
      ],
    },
    {
      label: "Popular Packages",
      items: [
        {
          key: "bali-group-id",
          label: "Best of Bali",
          image: baliBestHeroImage,
          path: "/countries/bali/bali-group",
        },
        {
          key: "bali-komodo-id",
          label: "Bali Komodo",
          image: baliKomodoHeroImage,
          path: "/countries/bali/bali-komodo",
        },
      ],
    },
    {
      label: "Luxperiences",
      items: [
        {
          key: "bir-music",
          label: "Bir Music Festival",
          image: birMusicHeroImage,
          path: "/events/bir-music-festival",
        },
      ],
    },
  ];

  return (
    <Navbar
      className="sticky bg-[#4861d8] bg-transparent py-2 backdrop-opacity-0"
      position="static"
    >
      {/* Mobile Menu */}
      <NavbarContent className="sm:hidden" justify="start">
        <Dropdown placement="bottom-start">
          <DropdownTrigger>
            <Button
              className={`min-w-unit-8 ${navigationTextColor}`}
              variant="light"
              isIconOnly
            >
              <GiHamburgerMenu className="text-xl" />
            </Button>
          </DropdownTrigger>
          <DropdownMenu aria-label="Mobile Navigation">
            {menuItems.map((menu) => (
              <DropdownItem
                key={menu.label}
                className="cursor-default bg-transparent hover:bg-transparent"
                textValue={menu.label}
              >
                <div className="font-semibold">{menu.label}</div>
                <div className="mt-2">
                  {menu.items.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => navigate(item.path)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && navigate(item.path)
                      }
                      className="flex w-full cursor-pointer items-center py-2 hover:bg-gray-100"
                      role="menuitem"
                      tabIndex={0}
                    >
                      <Image
                        src={item.image}
                        alt={item.label}
                        className="mr-2 h-8 w-8 rounded-full object-cover"
                        disableSkeleton
                      />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </DropdownItem>
            ))}
            <DropdownItem key="contact" textValue="Contact Us">
              <Link
                href="https://wa.me/917982471691"
                target="_blank"
                className="inline-block w-full font-semibold"
              >
                Contact Us
              </Link>
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>

      <NavbarBrand>
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5">
            <Image
              alt="Luxpackers logo"
              src={luxpackersLogo}
              className={`${luxpackersLogoClass} ml-1 mt-1 md:ml-0`}
              disableSkeleton
            />
          </a>
        </div>
      </NavbarBrand>

      {/* Desktop Navigation */}
      <NavbarContent
        className="hidden sm:flex md:gap-6 md:pl-16 lg:gap-12 lg:pl-0"
        justify="center"
      >
        {menuItems.map((menu) => (
          <Dropdown key={menu.label}>
            <NavbarItem>
              <DropdownTrigger>
                <Button
                  disableRipple
                  className={`bg-transparent p-0 data-[hover=true]:bg-transparent ${navigationTextColor} font-semibold md:text-sm lg:text-base`}
                  endContent={<MdExpandMore />}
                  radius="sm"
                  variant="light"
                >
                  {menu.label}
                </Button>
              </DropdownTrigger>
            </NavbarItem>
            <DropdownMenu
              aria-label={`${menu.label} Menu`}
              className={dropdownMenuClasses}
            >
              {menu.items.map((item) => (
                <DropdownItem
                  key={item.key}
                  onPress={() => navigate(item.path)}
                  className={dropdownItemClasses}
                  textValue={item.label}
                >
                  <div className="flex items-center">
                    <Image
                      src={item.image}
                      alt={item.label}
                      className="mr-4 h-12 w-12 rounded-full object-cover"
                      disableSkeleton
                    />
                    <span className="whitespace-nowrap font-semibold">
                      {item.label}
                    </span>
                  </div>
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
        ))}
        <NavbarItem>
          <Link
            color="foreground"
            href="https://wa.me/917982471691"
            target="_blank"
            className={`${navigationTextColor} font-semibold md:text-sm lg:text-base`}
          >
            Contact Us
          </Link>
        </NavbarItem>
      </NavbarContent>

      {/* Profile Navigation */}
      <NavbarContent as="div" justify="end">
        <Dropdown placement="bottom-end">
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="secondary"
              name="User"
              size="sm"
              src={userAvatar}
              showFallback
            />
          </DropdownTrigger>
          <DropdownMenu
            aria-label="Profile Actions"
            variant="flat"
            disabledKeys={["user_details"]}
            onAction={handleProfileActions}
          >
            <DropdownItem
              key="user_details"
              className="h-14 gap-2"
              textValue="Login Status"
            >
              {isLoggedIn ? (
                <>
                  <p className="font-semibold">Signed in as</p>
                  <p className="font-semibold">{userEmail}</p>
                </>
              ) : (
                <p className="font-semibold">Not signed in</p>
              )}
            </DropdownItem>
            {isLoggedIn && (
              <DropdownSection>
                <DropdownItem key="profile" textValue="Profile">
                  <RouterLink
                    to="/profile?tab=profile"
                    className="inline-block w-full"
                  >
                    Profile
                  </RouterLink>
                </DropdownItem>
                <DropdownItem
                  key="past_bookings"
                  textValue="Past Bookings"
                  showDivider
                >
                  <RouterLink
                    to="/profile?tab=bookings"
                    className="inline-block w-full"
                  >
                    Past Bookings
                  </RouterLink>
                </DropdownItem>
              </DropdownSection>
            )}
            <DropdownSection>
              {isLoggedIn ? (
                <DropdownItem key="logout" textValue="Log Out" color="danger">
                  Log Out
                </DropdownItem>
              ) : (
                <DropdownItem key="login" textValue="Log In" color="primary">
                  Log In
                </DropdownItem>
              )}
            </DropdownSection>
          </DropdownMenu>
        </Dropdown>
      </NavbarContent>
    </Navbar>
  );
};

export default Header;
