import React, { useEffect, useState } from "react";
import { FiUser } from "react-icons/fi";

const Help = () => {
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
    <div className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] min-h-screen md:ml-72 text-white p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
          Need Help?
        </h2>
        <p className="text-lg text-center mb-12 px-4 sm:px-0">
          Our team is here to assist you with any questions or technical issues. Reach out to us anytime!
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8">
          <div className="bg-[#111827] rounded-lg p-6 shadow-lg flex flex-col items-center">
            <div className="mb-4">
              <FiUser size={80} className="text-gray-300" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Ashif Siddiquie</h3>
            <p className="text-sm mb-2">
              Email:{" "}
              <a href="mailto:ebharatsec@gmail.com" className="text-blue-400">
                ebharatsec@gmail.com
              </a>
            </p>
            <p className="text-sm">
              Phone:{" "}
              <a href="tel:+1234567890" className="text-blue-400">
                (123) 456-7890
              </a>
            </p>
          </div>
          <div className="bg-[#111827] rounded-lg p-6 shadow-lg flex flex-col items-center">
            <div className="mb-4">
              <FiUser size={80} className="text-gray-300" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Ashif Siddiquie</h3>
            <p className="text-sm mb-2">
              Email:{" "}
              <a href="mailto:ebharatsec@gmail.com" className="text-blue-400">
                ebharatsec@gmail.com
              </a>
            </p>
            <p className="text-sm">
              Phone:{" "}
              <a href="tel:+1234567890" className="text-blue-400">
                (123) 456-7890
              </a>
            </p>
          </div>
          <div className="bg-[#111827] rounded-lg p-6 shadow-lg flex flex-col items-center">
            <div className="mb-4">
              <FiUser size={80} className="text-gray-300" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Ashif Siddiquie</h3>
            <p className="text-sm mb-2">
              Email:{" "}
              <a href="mailto:ebharatsec@gmail.com" className="text-blue-400">
                ebharatsec@gmail.com
              </a>
            </p>
            <p className="text-sm">
              Phone:{" "}
              <a href="tel:+1234567890" className="text-blue-400">
                (123) 456-7890
              </a>
            </p>
          </div>
          <div className="bg-[#111827] rounded-lg p-6 shadow-lg flex flex-col items-center">
            <div className="mb-4">
              <FiUser size={80} className="text-gray-300" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Developer</h3>
            <p className="text-sm mb-2">
              Email:{" "}
              <a href="mailto:test@gmail.com" className="text-blue-400">
                test@gmail.com
              </a>
            </p>
            <p className="text-sm">
              Phone:{" "}
              <a href="tel:+0987654321" className="text-blue-400">
                (098) 765-4321
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
