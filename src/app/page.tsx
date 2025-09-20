import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="max-w-6xl w-full flex bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Left Side - Picture */}
        <div className="w-1/2">
          <img
            src="/1.jpg" // apni image yahan add karein /public folder mein
            alt="Home"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side - Content */}
        <div className="w-1/2 p-10 flex flex-col justify-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
          <p className="text-gray-600 mb-6">
            This is a simple Next.js 15 website with Tailwind CSS. You can navigate to About and Contact pages.
          </p>
          
        </div>
      </div>
    </div>
  );
};

export default Home;
