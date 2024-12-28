import React, { useEffect, useState } from 'react';

const InstagramTrackers = () => {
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
    <div className="min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] md:ml-72  text-white font-sans">
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold text-center mb-8">Instagram IP Tracker</h1>
        <div className="flex flex-wrap justify-between">
          <div className="w-full lg:w-1/2 p-4">
            <div className="bg-gray-900 rounded-lg p-6">
              <form>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
                    placeholder="Enter title"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Phone Number</label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Notes</label>
                  <textarea
                    className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
                    rows="3"
                    placeholder="Enter notes"
                  ></textarea>
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Case Number</label>
                  <input
                    type="text"
                    className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2"
                    placeholder="Enter case number"
                  />
                </div>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    className="bg-green-900 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-lg"
                  >
                    Capture
                  </button>
                  <button
                    type="button"
                    className="bg-teal-900 hover:bg-teal-800 text-white font-bold py-2 px-4 rounded-lg"
                  >
                    Fast Capture
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="w-full lg:w-1/2 p-4">
            <div className="bg-gray-900 rounded-lg p-6 h-full">
              <h2 className="text-xl font-semibold mb-4">Response Output</h2>
              <div className="border border-gray-700 rounded-lg p-4 h-64 overflow-y-auto">
                <p>No response yet...</p>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 bg-gray-900 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Captured Data List</h2>
          <input
            type="text"
            className="w-full bg-gray-800 text-white border border-gray-700 rounded-lg p-2 mb-4"
            placeholder="Filter by Title, Phone, Case Number..."
          />
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-left text-white">
              <thead>
                <tr className="bg-gray-800">
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Phone</th>
                  <th className="px-4 py-2">Notes</th>
                  <th className="px-4 py-2">Case Number</th>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Type</th>
                  <th className="px-4 py-2">Dest IP</th>
                  <th className="px-4 py-2">City</th>
                  <th className="px-4 py-2">Created At</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-gray-800 hover:bg-gray-700 transition-colors">
                  <td className="px-4 py-2">Fast Capture</td>
                  <td className="px-4 py-2">1234567890</td>
                  <td className="px-4 py-2">Test note</td>
                  <td className="px-4 py-2">W-fast-capture</td>
                  <td className="px-4 py-2">27/11/2024, 13:58:58</td>
                  <td className="px-4 py-2">W-fast-capture</td>
                  <td className="px-4 py-2">106.216.252.128</td>
                  <td className="px-4 py-2">Pune</td>
                  <td className="px-4 py-2">27/11/2024, 1:59:14 PM</td>
                </tr>
                
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstagramTrackers;
