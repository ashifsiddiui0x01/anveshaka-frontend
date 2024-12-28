import React, { useEffect, useState } from "react";

const Camtrace = () => {
       const [loading, setLoading] = useState(true);
              
  const [filters, setFilters] = useState({
    camera: "",
    resolution: "",
    frameRate: "",
    location: "",
    timeZone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };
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
    <div className="min-h-screen bg-gradient-to-r from-[#0c1445] via-[#1b3f7c] to-[#0c1445] md:ml-72 text-gray-200 p-6 flex flex-col pt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {[
          { name: "camera", label: "Camera" },
          { name: "resolution", label: "Resolution" },
          { name: "frameRate", label: "Frame Rate" },
          { name: "location", label: "Location" },
          { name: "timeZone", label: "Time Zone" },
        ].map((filter) => (
          <select
            key={filter.name}
            name={filter.name}
            value={filters[filter.name]}
            onChange={handleChange}
            className="p-3 border border-gray-700 bg-gray-800 text-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 w-full"
          >
            <option value="">{`Select ${filter.label}`}</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
      
        <div className="flex-1 bg-gray-800 p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Image Content</h2>
          <div className="relative h-56 sm:h-72 md:h-80 lg:h-96 bg-gray-700 rounded-lg">
            <img
              src="https://media.istockphoto.com/id/2170790699/photo/a-christmas-tree-ornament-with-a-glass-ball-inside-of-it.jpg?s=2048x2048&w=is&k=20&c=Es7yAMYyKWMAHd-hqbhkUYtyo0rHmwQIFm3SPezr0n0="
              alt="Image Content"
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>

        <div className="flex-1 bg-gray-800 p-4 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Location Content</h2>
          <div className="relative h-56 sm:h-72 md:h-80 lg:h-96 bg-gray-700 rounded-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119103.59370721232!2d85.0816841019798!3d25.59409475676057!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398d55b9e2aa264f%3A0x6af02283d7d9b35a!2sPatna%2C%20Bihar%2C%20India!5e0!3m2!1sen!2sus!4v1689934133774!5m2!1sen!2sus"
              title="Map"
              className="w-full h-full rounded-lg"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Camtrace;
