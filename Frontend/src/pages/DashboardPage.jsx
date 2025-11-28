import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const DashboardPage = () => {
  const { user } = useAuth();

  // Data for attractive cards
  const dashboardCards = [
    {
      title: "Your Tasks",
      description: "Keep track of all your active and completed missions.",
      image: "https://tse4.mm.bing.net/th?id=OIP.0a5xyqLxc5JHeTlmM5kyfQAAAA&pid=Api&P=0&h=180", // Placeholder image
      link: "/missions",
      bgColor: "bg-blue-500",
      hoverBg: "hover:bg-blue-600"
    },
    {
      title: "Edit Profile",
      description: "Update your personal information and preferences.",
      image: "https://tse3.mm.bing.net/th?id=OIP.kuYY5W6X_KS2glrc2Kb6OgHaHa&pid=Api&P=0&h=180", // Placeholder image
      link: "/profile",
      bgColor: "bg-purple-500",
      hoverBg: "hover:bg-purple-600"
    },
    {
      title: "Reports",
      description: "View analytics and progress reports.",
      image: "https://tse1.mm.bing.net/th?id=OIP.cuSQajSD01Zz2AXHx7MLdgHaI7&pid=Api&P=0&h=180", // Placeholder image
      link: "#", // No specific page yet
      bgColor: "bg-red-500",
      hoverBg: "hover:bg-red-600"
    },
    {
      title: "Settings",
      description: "Configure app settings and notifications.",
      image: "https://tse1.mm.bing.net/th?id=OIP.ZMjP9iJ0aCk9ob0ZMRYXswHaHa&pid=Api&P=0&h=180", // Placeholder image
      link: "#", // No specific page yet
      bgColor: "bg-yellow-500",
      hoverBg: "hover:bg-yellow-600"
    }
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white p-4 animate-gradient-shift">
      <div className="bg-white text-gray-800 p-8 rounded-lg shadow-xl text-center max-w-4xl w-full transform transition-all duration-500 ease-in-out scale-95 hover:scale-100">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-blue-700 animate-fade-in-down">
          Welcome to Your Dashboard, <span className="text-indigo-600">{user?.username || 'User'}</span>!
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-600 animate-fade-in">
          Your personalized space to manage your tasks, track progress, and achieve goals.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {dashboardCards.map((card, index) => (
            <Link
              key={index}
              to={card.link}
              className={`block ${card.bgColor} ${card.hoverBg} text-white rounded-lg shadow-lg overflow-hidden
                         transform hover:-translate-y-2 transition-all duration-300 ease-in-out
                         animate-fade-in delay-${index * 100}`} // Add delay for staggered animation
            >
              <div className="p-4">
                <img src={card.image} alt={card.title} className="w-24 h-24 mx-auto rounded-full object-cover mb-4 shadow-md" />
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-sm opacity-90">{card.description}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Existing buttons, now as Links for navigation */}
        <div className="mt-8 space-y-4 md:space-y-0 md:space-x-4 flex flex-col md:flex-row justify-center">
          <Link
            to="/missions"
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"></path></svg>
            View My Missions
          </Link>
          <Link
            to="/profile"
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md flex items-center justify-center"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
            Edit Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;