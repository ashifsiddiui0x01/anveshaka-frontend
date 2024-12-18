import React from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { MdSettings } from "react-icons/md";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { RiQuestionLine } from "react-icons/ri";
import Logo from "../image/logo.png";

const Navbar = () => {
  return (
    <nav
      className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]
       text-white flex items-center justify-between px-6 py-3 shadow-lg"
    >
      <div className="flex items-center space-x-4">
        <img src={Logo} alt="Logo" className="w-12 h-12 brightness-200 invert" />
        <h1 className="text-2xl font-semibold tracking-wide">Anveshaka</h1>
      </div>
      <div className="flex items-center bg-[#192142] px-4 py-2 rounded-lg border border-[#4dc9ff] shadow-inner">
        <input
          type="text"
          placeholder="Type to search..."
          className="bg-transparent outline-none text-white placeholder-[#b0bec5] font-light tracking-wider"
        />
        <FaSearch className="text-white ml-3 hover:text-[#4dc9ff] cursor-pointer transition duration-300" />
      </div>
      <div className="flex items-center space-x-8">
        <div className="relative">
          <HiOutlineLightningBolt className="text-2xl hover:text-[#4dc9ff] cursor-pointer transition duration-300" />
          <span className="absolute -top-2 -right-2 bg-[#4dc9ff] text-[#0c0f1c] text-xs rounded-full px-1.5 font-semibold">
            4
          </span>
        </div>
        <MdSettings className="text-2xl cursor-pointer hover:text-[#4dc9ff] transition duration-300" />
        <div className="relative">
          <RiQuestionLine className="text-2xl hover:text-[#4dc9ff] cursor-pointer transition duration-300" />
          <span className="absolute -top-2 -right-2 bg-[#4dc9ff] text-[#0c0f1c] text-xs rounded-full px-1.5 font-semibold">
            13
          </span>
        </div>
        <FaUserCircle className="text-4xl hover:text-[#4dc9ff] transition duration-300 cursor-pointer" />
        <span className="text-sm font-medium tracking-wide">Kevin Flynn</span>
      </div>
    </nav>
  );
};

export default Navbar;
