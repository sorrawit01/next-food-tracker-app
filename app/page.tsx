import React from 'react';

// Component for the Food Tracker home page.
// Utilizes Tailwind CSS for clean and responsive styling.
export default function HomePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-teal-400 via-sky-500 to-indigo-600 p-4">
      <div className="text-center bg-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-lg w-full transform transition-all duration-300 ease-in-out hover:scale-105">

        {/* Main title */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-2">
          Welcome to Food Tracker
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          Track your meal!!!
        </p>

        {/* Placeholder image (you can replace this URL with your own image) */}
        <div className="flex justify-center mb-8">
          <img
            src="https://placehold.co/250x250/E5E7EB/4B5563?text=Food+Tracker"
            alt="Food Tracker App Logo"
            className="rounded-full shadow-lg border-4 border-gray-200"
          />
        </div>

        {/* Buttons for registration and login */}
        <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">

          {/* Register button */}
          <a href="/register" className="w-full sm:w-auto">
            <div className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105 cursor-pointer">
              Register
            </div>
          </a>

          {/* Login button */}
          <a href="/login" className="w-full sm:w-auto">
            <div className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-md border border-indigo-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-transform transform hover:scale-105 cursor-pointer">
              Login
            </div>
          </a>

        </div>
      </div>
    </div>
  );
}
