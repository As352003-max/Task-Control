import React from 'react';
import { Link } from 'react-router-dom'; // Import Link for internal navigation

const HomePage = () => {
  // Data for feature cards
  const featureCards = [
    {
      title: "Task Management",
      description: "Organize and prioritize your tasks with ease.",
      icon: ( // Using SVG icons for simplicity, could be image URLs
        <svg className="w-12 h-12 text-blue-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path>
        </svg>
      ),
      bgColor: "bg-white",
      hoverBg: "hover:bg-gray-50"
    },
    {
      title: "Progress Tracking",
      description: "Monitor your progress and stay motivated towards your goals.",
      icon: (
        <svg className="w-12 h-12 text-green-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8l2-2m0 0l2-2m-2 2l-2-2m2 2L16 6m0 0a2 2 0 002 2h3a2 2 0 002-2V4a2 2 0 00-2-2h-3a2 2 0 00-2 2v2m0 0a2 2 0 002 2h3a2 2 0 002-2V4a2 2 0 00-2-2h-3a2 2 0 00-2 2v2M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8s-9-3.582-9-8 4.03-8 9-8 9 3.582 9 8z"></path>
        </svg>
      ),
      bgColor: "bg-white",
      hoverBg: "hover:bg-gray-50"
    },
    {
      title: "Goal Setting",
      description: "Define clear objectives and break them down into actionable steps.",
      icon: (
        <svg className="w-12 h-12 text-purple-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.79 2-4 2s-4-.895-4-2 1.79-2 4-2 4 .895 4 2zm-4 0V6a2 2 0 012-2h2.5M14 11l-3-3M14 11v-5m0 5h5m-5 0l3 3m-3 0h-5m0 0l3-3"></path>
        </svg>
      ),
      bgColor: "bg-white",
      hoverBg: "hover:bg-gray-50"
    },
    {
      title: "User Profile",
      description: "Customize your profile and manage your account settings.",
      icon: (
        <svg className="w-12 h-12 text-yellow-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
        </svg>
      ),
      bgColor: "bg-white",
      hoverBg: "hover:bg-gray-50"
    }
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200 text-gray-800 p-4 animate-gradient-shift">
      <div className="text-center bg-white/80 backdrop-blur-sm p-8 rounded-lg shadow-2xl max-w-5xl w-full transform transition-all duration-500 animate-fade-in-up">
        <div className="flex flex-col items-center justify-center mb-8">
          <img
            src="https://tse3.mm.bing.net/th?id=OIP.H7pt8VuGpDqRfC9Qo16yWwAAAA&pid=Api&P=0&h=180" // A central, appealing image
            alt="Mission Tracker Icon"
            className="w-48 h-48 object-contain mb-6 animate-float"
          />
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-blue-800 animate-fade-in-down">
            Welcome to the Tasks Tracker!
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-700 animate-fade-in delay-100">
            Empower your productivity. Manage your tasks, track your progress, and achieve your goals with ease.
          </p>
        </div>

        {/* Feature Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {featureCards.map((card, index) => (
            <div
              key={index}
              className={`${card.bgColor} ${card.hoverBg} text-gray-800 rounded-lg shadow-md p-6
                         flex flex-col items-center text-center transform hover:-translate-y-2 transition-all duration-300 ease-in-out
                         animate-fade-in delay-${index * 150}`} // Staggered animation
            >
              {card.icon}
              <h3 className="text-xl font-bold mb-2">{card.title}</h3>
              <p className="text-sm text-gray-600">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="space-x-4 flex justify-center flex-wrap gap-4 animate-fade-in delay-500">
          <Link
            to="/signup"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Get Started
          </Link>
          <Link
            to="/login"
            className="inline-block bg-transparent border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;