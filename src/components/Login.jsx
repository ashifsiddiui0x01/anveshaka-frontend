import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { FiEye, FiEyeOff } from 'react-icons/fi';

const Login = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [passwordVisible, setPasswordVisible] = useState(false); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    if (!formData.password.trim()) newErrors.password = 'Password is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      Swal.fire({
        title: 'Validation Error',
        text: 'Please fill out all required fields',
        icon: 'warning',
        confirmButtonText: 'OK',
      });
      return;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/v1/login', formData);

      Swal.fire({
        title: 'Success!',
        text: response.data.message,
        icon: 'success',
        confirmButtonText: 'OK',
      });

      localStorage.setItem('authToken', response.data.token);

      window.location.href = "/home";
    } catch (error) {
      Swal.fire({
        title: 'Error!',
        text: error.response?.data?.message || 'Something went wrong',
        icon: 'error',
        confirmButtonText: 'OK',
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445]">
      <div className="p-6 bg-gray-900 rounded-lg shadow-lg max-w-md w-full border border-blue-500">
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">
          Secure Login
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="text"
              name="username"
              placeholder="Enter Username"
              value={formData.username}
              onChange={handleChange}
              className="w-full p-3 bg-black text-blue-400 border border-blue-600 rounded-md focus:outline-none focus:ring focus:ring-blue-400 placeholder-gray-600"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username}</p>
            )}
          </div>
          <div className="relative">
            <input
              type={passwordVisible ? 'text' : 'password'} 
              name="password"
              placeholder="Enter Password"  
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 bg-black text-blue-400 border border-blue-600 rounded-md focus:outline-none focus:ring focus:ring-blue-400 placeholder-gray-600"
            />
            <span
              onClick={() => setPasswordVisible(!passwordVisible)}
              className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer text-blue-400"
            >
              {passwordVisible ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </span>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-black font-semibold rounded-md hover:bg-blue-500 transition duration-300"
          >
            Login
          </button>
        </form>
        <p className="text-gray-500 text-sm text-center mt-4">
          Unauthorized access is strictly prohibited.
        </p>
      </div>
    </div>
  );
};

export default Login;
