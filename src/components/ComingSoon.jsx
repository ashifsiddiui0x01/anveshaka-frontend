import React, { useState, useEffect } from 'react';

const ComingSoon = () => {
   const [loading, setLoading] = useState(true);
  
    
  const [timeLeft, setTimeLeft] = useState({});
  
  const calculateTimeLeft = () => {
    const targetDate = new Date('2024-12-31T00:00:00'); 
    const currentDate = new Date();
    const difference = targetDate - currentDate;

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }
  };
  

  useEffect(() => {
    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, []);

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
    <div className="flex justify-center md:ml-72 items-center min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] text-white">
      <div className="text-center px-6 py-8 sm:px-12 sm:py-16 rounded-lg shadow-lg bg-[#1e2a47]">
        <h1 className="text-5xl font-extrabold mb-6">Coming Soon!</h1>
        <p className="text-xl mb-10 font-medium text-gray-300">We're working on something amazing. Stay tuned!</p>
        
        <div className="bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 p-8 rounded-lg shadow-lg max-w-lg mx-auto">
          <h2 className="text-4xl font-semibold text-center text-white mb-6">Launching in:</h2>
          <div className="flex justify-center items-center space-x-6 text-2xl font-mono text-white">
            <div className="bg-blue-800 p-4 rounded-lg">
              <span className="block text-xl">Days</span>
              <span className="font-bold text-3xl">{timeLeft.days}</span>
            </div>
            <div className="bg-blue-800 p-4 rounded-lg">
              <span className="block text-xl">Hours</span>
              <span className="font-bold text-3xl">{timeLeft.hours}</span>
            </div>
            <div className="bg-blue-800 p-4 rounded-lg">
              <span className="block text-xl">Minutes</span>
              <span className="font-bold text-3xl">{timeLeft.minutes}</span>
            </div>
            <div className="bg-blue-800 p-4 rounded-lg">
              <span className="block text-xl">Seconds</span>
              <span className="font-bold text-3xl">{timeLeft.seconds}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
