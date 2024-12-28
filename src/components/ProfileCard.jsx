import React, { useEffect, useState } from "react";
import { FiUser } from "react-icons/fi";

const ProfileCard = () => {
   const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => setLoading(false), 1000); 
      return () => clearTimeout(timer);
    }, []);
  
    if (loading) {
      return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]">
        <div className="loader border-t-4 border-b-4 border-blue-500 w-12 h-12 rounded-full animate-spin"></div>
      </div>
      );
    }
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] md:items-center md:justify-around p-6">
      <div className="relative bg-[#1a1d2e] text-white rounded-2xl shadow-lg overflow-hidden w-full max-w-md">
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-700 via-purple-600 to-transparent opacity-30 blur-lg"></div>

        <div className="relative z-10 p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-[#2e3b4e] to-[#3d4a5f] p-4 rounded-full shadow-lg">
              <FiUser size={80} className="text-blue-400" />
            </div>
          </div>

          <h3 className="text-2xl font-bold text-center mb-2">Ashif</h3>
          <p className="text-center text-sm text-gray-400">Cybersecurity Specialist</p>

          <div className="mt-6 space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Username:</span>
              <span className="text-blue-400">ashif</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Phone:</span>
              <span className="text-blue-400">9687586755</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">Location:</span>
              <span className="text-blue-400">Bihar</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">API Limit:</span>
              <span className="text-blue-400">5000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400 font-medium">API Usage:</span>
              <span className="text-blue-400">31</span>
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-semibold py-2 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105">
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
