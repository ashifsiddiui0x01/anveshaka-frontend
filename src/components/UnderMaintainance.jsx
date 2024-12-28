import React, { useEffect, useState } from "react";

const UnderMaintenance = () => {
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
    <div className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]  md:ml-72 min-h-screen flex flex-col items-center justify-center text-white p-4">
      <div className="text-center max-w-lg md:max-w-2xl">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
          🚧 Under Maintenance 🚧
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-6 leading-relaxed">
          We're working hard to improve your experience. Our site will be back
          online shortly. Thank you for your patience!
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md font-semibold text-sm sm:text-base">
            Contact Support
          </button>
          <button className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-md font-semibold text-sm sm:text-base">
            Back to Homepage
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnderMaintenance;
