import React, { useState } from "react";
import { Link } from "react-router-dom";
import NavLinks from "./NavLinks";
import LoginButton from "./LoginButton";

const Navbar = () => {

  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white">
      <div className="flex items-center font-medium justify-around">
        <div className="z-50 p-5 md:w-auto w-full flex justify-between">
          <p className="text-2xl font-bold text-blue-900">Web Logo</p>
          {/* <img src={logo} alt="" className='md:cursor-pointer h-9' /> */}
          <div onClick={() => setOpen(!open)} className="text-3xl md:hidden">
            <ion-icon name={`${open ? 'close' : 'menu'}`}></ion-icon>
          </div>
        </div>

        <ul className="md:flex hidden uppercase items-center gap-8 font-[Poppins]">
          <li>
            <Link to={"/"} className="py-7 px-3 inline-block">
              Home
            </Link>
          </li>
          <NavLinks />
        </ul>

        <div className="md:block hidden">
          <LoginButton />
        </div>

        {/* Mobile Devices Nav */}
        <ul
          className={
            `md:hidden bg-white absolute  w-full h-full bottom-0 py-24 pl-4 duration-500 ${open ? 'right-0': 'right-[100%]'}`
          }
        >
          <li>
            <Link to={"/"} className="py-7 px-3 inline-block">
              Home
            </Link>
          </li>
          <NavLinks />
          <div className="py-5">
            <LoginButton />
          </div>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
