import React, { useState } from "react";
import { Link } from "react-router-dom";
import { links } from "./myLinks";

const NavLinks = () => {
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  return (
    <>
      {links.map((link) => (
        <div>
          <div className="px-3 text-left md:cursor-pointer group">
            <h1
              onClick={() => {
                heading !== link.name ? setHeading(link.name) : setHeading("");
                setSubHeading("");
              }}
              className="py-7 flex justify-between items-center md:pr-0 pr-5 group"
            >
              {link.name}
              <span className="text-xl md:hidden inline">
                <ion-icon
                  name={`${
                    heading === link.name ? "chevron-up" : "chevron-down"
                  }`}
                ></ion-icon>
              </span>

              {/* Desktop view */}
              <span className="text-xl md:mt-1 md:ml-2 md:block hidden group-hover:rotate-180 group-hover:-mt-3">
                <ion-icon
                  name="chevron-down"
                ></ion-icon>
              </span>
            </h1>
            {link.submenu && (
              <div>
                <div className="absolute top-20 hidden group-hover:md:block hover:md:block">
                  <div className="py-3">
                    <div className="w-4 h-4 left-3 absolute bg-white mt-1 rotate-45"></div>
                  </div>
                  <div className="bg-white p-5 grid grid-cols-3 gap-10">
                    {link.subLinks.map((mysubLinks) => (
                      <div>
                        <h1 className="text-large font-semibold">
                          {mysubLinks.head}
                        </h1>
                        {mysubLinks.subLink.map((slink) => (
                          <li className="text-sm text-gray-600 my-2.5">
                            <Link
                              className="hover:text-purple-800"
                              to={slink.link}
                            >
                              {slink.name}
                            </Link>
                          </li>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* mobiles menus  */}
          <div className={`${heading === link.name ? "md:hidden" : "hidden"}`}>
            {link.subLinks.map((slinks) => (
              <div>
                <div>
                  <h1 onClick={() => {
                    subHeading !== slinks.head ? setSubHeading(slinks.head) : setSubHeading('')
                  }} className="py-4 pl-7 font-semibold md:pr-0 pr-7 flex justify-between items-center">
                    {slinks.head}
                    <span className="text-xl md:mt-1 md:ml-2 inline">
                      <ion-icon
                        name={`${
                          subHeading === slinks.head
                            ? "chevron-up"
                            : "chevron-down"
                        }`}
                      ></ion-icon>
                    </span>
                  </h1>
                  <div
                    className={`${
                      subHeading === slinks.head ? "md:hidden" : "hidden"
                    }`}
                  >
                    {slinks.subLink.map((slink) => (
                      <li className="py-3 pl-14">
                        <Link to={slink.link}>{slink.name}</Link>
                      </li>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  );
};

export default NavLinks;
