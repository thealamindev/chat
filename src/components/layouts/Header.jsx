import React from "react";
import { Link } from "react-router-dom";

import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

const Header = () => {
  return (
    <>
      <div className="py-5 fixed left-0 top-0 w-full">
        <div className="max-w-[1320px] m-auto">
          <Navbar fluid rounded>
            <NavbarBrand as={Link} href="/">
              <img
                src="https://cdn2.iconfinder.com/data/icons/frosted-glass/512/Chat.png"
                className="mr-3 h-6 sm:h-9"
                alt="Flowbite React Logo"
              />
              <span className="self-center whitespace-nowrap text-xl font-semibold">
                Chatty
              </span>
            </NavbarBrand>
            <NavbarToggle />
            <NavbarCollapse>
              <NavbarLink className="text-base" as={Link} to="/">
                Home
              </NavbarLink>

              <NavbarLink className="text-base" as={Link} to="/login">
                Login
              </NavbarLink>

              <NavbarLink className="text-base" as={Link} to="/signup">
                Signup
              </NavbarLink>
            </NavbarCollapse>
          </Navbar>
        </div>
      </div>
    </>
  );
};

export default Header;
