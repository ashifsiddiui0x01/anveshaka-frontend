import React from 'react';
import { useNavigate } from 'react-router-dom';

const Error404 = () => {
  const navigate = useNavigate();

  const goHome = () => {
    navigate('/home'); 
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] text-white">
      <div className="text-center p-8 sm:p-16 bg-[#1a1d2e] rounded-lg shadow-lg max-w-lg mx-auto">
        <h1 className="text-6xl font-extrabold mb-6">404</h1>
        <p className="text-2xl font-medium mb-8">Oops! The page you're looking for doesn't exist.</p>
        <p className="text-lg text-gray-300 mb-12">It looks like the page you're trying to reach has been moved or doesn't exist.</p>

        <button
          onClick={goHome}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition duration-300"
        >
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default Error404;
