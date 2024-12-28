import React, { useState } from "react";
import { MdContactPhone } from "react-icons/md";
import { BiLogOut } from "react-icons/bi";
import { FaSearch } from "react-icons/fa";
import { IoPerson } from "react-icons/io5";
import { IoIosHome } from "react-icons/io";
import { FaSearchLocation } from "react-icons/fa";
import { BsGeoAlt } from "react-icons/bs";
import { FaCamera } from "react-icons/fa";
import { LuRadioTower } from "react-icons/lu";
import { AiOutlineFileSearch } from "react-icons/ai";
import { HiMenuAlt3 } from "react-icons/hi";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#1b3f7c] rounded-full text-white shadow-lg"
        onClick={toggleSidebar}
      >
        <HiMenuAlt3 className="text-2xl" />
      </button>

      <div
        className={`fixed h-full bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] shadow-lg z-40 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:w-72`}
      >
        <div className="flex flex-col justify-between h-full">
          <div className="overflow-y-auto">
            <nav className="mt-8">
              <Link
                to="/home"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <IoIosHome className="text-xl" />
                <span className="ml-4 text-base font-medium">HOME</span>
              </Link>

              <Link
                to="/profile"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <IoPerson className="text-xl" />
                <span className="ml-4 text-base font-medium">PROFILE</span>
              </Link>

              <Link
                to="/trackers"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <FaSearchLocation className="text-xl" />
                <span className="ml-4 text-base font-medium">TRACKERS</span>
              </Link>
              <Link
                to="/camtrace"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <FaCamera className="text-xl" />
                <span className="ml-4 text-base font-medium">CAMTRACE</span>
              </Link>
              <Link
                to="/geotracer"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <BsGeoAlt className="text-2xl font-bold" />
                <span className="ml-4 text-base font-medium">GEOTRACER</span>
              </Link>
              <Link
                to="/cdr"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <AiOutlineFileSearch className="text-2xl font-bold" />
                <span className="ml-4 text-base font-medium">CDR-ANALYZER</span>
              </Link>
              <Link
                to="/ipdr"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <AiOutlineFileSearch className="text-2xl font-bold" />
                <span className="ml-4 text-base font-medium">IPDR-ANALYZER</span>
              </Link>
              <Link
                to="/tower"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <LuRadioTower className="text-2xl font-bold" />
                <span className="ml-4 text-base font-medium">
                  TOWER DUMP-ANALYZER
                </span>
              </Link>
              <Link
                to="/coming"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <FaSearch className="text-xl" />
                <span className="ml-4 text-base font-medium">
                  OSINT <span className="text-sm text-gray-600">(coming soon)</span>
                </span>
              </Link>
              <Link
                to="/help"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <MdContactPhone className="text-2xl" />
                <span className="ml-4 text-base font-medium">HELP</span>
              </Link>
              <Link
                to="/faq"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <MdContactPhone className="text-2xl" />
                <span className="ml-4 text-base font-medium">FAQ</span>
              </Link>
              <Link
                to="/logout"
                className="flex items-center text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md"
              >
                <BiLogOut className="text-2xl text-red-500" />
                <span className="ml-4 text-base font-medium text-red-500">
                  LOGOUT
                </span>
              </Link>
            </nav>
          </div>
          <h1 className="flex items-center text-xl font-oswald text-white py-3 pl-8 pr-4 rounded-md transition-all duration-300 shadow-md">
            By eBharatsec
          </h1>
        </div>
      </div>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
