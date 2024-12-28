import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaInstagram, FaFacebookMessenger, FaTelegramPlane, FaSignal } from "react-icons/fa";
import { Link } from "react-router-dom"; 

function Trackers() {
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

  const trackers = [
    { name: "WhatsApp Tracker", icon: <FaWhatsapp className="text-green-500" />, path: "/whatsapp-tracker" },
    { name: "Instagram Tracker", icon: <FaInstagram className="text-pink-500" />, path: "/instagram-tracker" },
    { name: "Messenger Tracker", icon: <FaFacebookMessenger className="text-blue-500" />, path: "/messenger-tracker" },
    { name: "Telegram Tracker", icon: <FaTelegramPlane className="text-blue-400" />, path: "/telegram-tracker" },
    { name: "Signal Tracker", icon: <FaSignal className="text-gray-500" />, path: "/signal-tracker" },
  ];

  return (
    <div className="bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] min-h-screen p-6 md:ml-72 text-white font-mono">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trackers.map((tracker, index) => (
          <Link key={index} to={tracker.path}>
            <div className="group flex flex-col items-center justify-center p-6 bg-[#141828] rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00ff88]/50">
              <div className="text-5xl text-[#00ff88] mb-4 group-hover:animate-pulse">
                {tracker.icon}
              </div>
              <h2 className="text-lg font-semibold tracking-wide text-[#e0e0e0] group-hover:text-[#00ff88]">
                {tracker.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
      <style jsx>{`
        body {
          background: url('/assets/subtle-grid.png') #0c0f1f;
          background-size: 8px 8px;
          background-blend-mode: overlay;
        }
      `}</style>
    </div>
  );
}

export default Trackers;
