import React, { useState } from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { MdSettings } from "react-icons/md";
import { HiOutlineLightningBolt } from "react-icons/hi";
import { RiQuestionLine } from "react-icons/ri";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import Logo from "../image/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav
      className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]
      text-white flex items-center justify-between px-16 py-3 shadow-lg sticky top-0 z-50"
    >
  
      <div className="flex items-center space-x-4">
        <img src={Logo} alt="Logo" className="w-10 h-10 brightness-200 invert" />
        <h1 className="text-xl font-semibold tracking-wide  sm:block">Anveshaka</h1>
      </div>

    
      <div className="hidden md:flex items-center bg-[#192142] px-4 py-2 rounded-lg border border-[#4dc9ff] shadow-inner">
        <input
          type="text"
          placeholder="Type to search..."
          className="bg-transparent outline-none text-white placeholder-[#b0bec5] font-light tracking-wider"
        />
        <FaSearch className="text-white ml-3 hover:text-[#4dc9ff] cursor-pointer transition duration-300" />
      </div>

      {/* Desktop Icons */}
      <div className="hidden md:flex items-center space-x-6">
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
        <FaUserCircle className="text-3xl hover:text-[#4dc9ff] transition duration-300 cursor-pointer" />
        <span className="text-sm font-medium tracking-wide hidden lg:block">Kevin Flynn</span>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl text-white focus:outline-none"
        onClick={toggleMenu}
      >
        {isMenuOpen ? <IoClose /> : <HiMenuAlt3 />}
      </button>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] text-white flex flex-col items-center py-4 shadow-lg md:hidden">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center bg-[#192142] px-4 py-2 rounded-lg border border-[#4dc9ff] shadow-inner">
              <input
                type="text"
                placeholder="Type to search..."
                className="bg-transparent outline-none text-white placeholder-[#b0bec5] font-light tracking-wider"
              />
              <FaSearch className="text-white ml-3 hover:text-[#4dc9ff] cursor-pointer transition duration-300" />
            </div>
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
            <FaUserCircle className="text-3xl hover:text-[#4dc9ff] transition duration-300 cursor-pointer" />
            <span className="text-sm font-medium tracking-wide">Kevin Flynn</span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
