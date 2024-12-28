import React, { useEffect, useState } from "react";

const Ipdr = () => {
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
    <div className="flex flex-col md:ml-72 p-4 bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] text-gray-200">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-center bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] p-6 shadow-md rounded-lg">
        <div className="flex flex-col gap-4 md:col-span-2">
          <select className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2 ">
            <option>India</option>
          </select>
          <select className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2 ">
            <option>All Cases</option>
          </select>
          <select className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2 ">
            <option>All Providers</option>
          </select>
        </div>

        <div className="lg:col-span-1 -mt-32">
          <label className="block text-sm font-medium text-gray-400 mb-1">Mobile Number</label>
          <input
            type="text"
            placeholder="Enter Mobile Number"
            className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2  w-full"
          />
        </div>

        <div className="flex flex-col gap-4 md:flex-row lg:col-span-2 -mt-32">
          <div className="flex flex-col w-full">
            <label className="text-sm font-medium text-gray-400 mb-1">Date</label>
            <input
              type="date"
              className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2 "
            />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-sm font-medium text-gray-400 mb-1">Time</label>
            <input
              type="time"
              className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2 "
            />
          </div>
        </div>

        <div className="flex justify-center lg:justify-end lg:col-span-5 ">
          <button className="p-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:bg-green-600 transition-all w-full md:w-auto">
            Search
          </button>
        </div>
      </div>

      <div className="flex flex-wrap bg-gray-800 mt-4 p-2 rounded-lg">
        {["FQLC", "FQLC Summary", "FQLC - OP", "Map", "Movements"].map((tab, idx) => (
          <div
            key={idx}
            className={`flex-1 text-center py-3 m-1 ${
              tab === "Map"
                ? "bg-green-500 text-white"
                : "bg-gray-600 hover:bg-gray-500 text-gray-300"
            } rounded-lg transition-all`}
          >
            {tab}
          </div>
        ))}
      </div>
      <div className="flex flex-grow mt-4 flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
        <div className="w-full lg:w-1/4 space-y-4">
          {[
            "Google Earth",
            "Towers",
            "With Time",
            "Path",
            "Moving Path",
            "Path At Once",
            "All Call Locations",
            "Location In Range",
            "Fullscreen",
          ].map((btn, idx) => (
            <button
              key={idx}
              className="w-full p-3 bg-gray-800 text-gray-300 rounded-lg text-left hover:bg-gray-600 hover:shadow-md transition-all"
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="flex-1 p-4 bg-gray-800 shadow-lg rounded-lg relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119103.59370721232!2d85.0816841019798!3d25.59409475676057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d55b9e2aa264f%3A0x6af02283d7d9b35a!2sPatna%2C%20Bihar%2C%20India!5e0!3m2!1sen!2sus!4v1689934133774!5m2!1sen!2sus"
            className="w-full h-64 lg:h-full rounded-lg"
            title="Map"
          ></iframe>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-black bg-opacity-50 rounded-full w-36 h-36 lg:w-48 lg:h-48 border-2 border-black"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ipdr;
