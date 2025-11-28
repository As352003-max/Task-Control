import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <nav className="bg-gray-800 p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* ✨ UPDATED ICON NEXT TO MISSIONAPP TEXT ✨ */}
        <Link to="/" className="text-white text-2xl font-bold tracking-wider flex items-center">
          <img
            src="https://tse1.mm.bing.net/th?id=OIP.yDjAR_pBxbAQWGvn9dXxyQAAAA&pid=Api&P=0&h=180" // New Icon URL
            alt="MissionApp Icon"
            className="w-8 h-8 mr-2" // Keep current size and margin
          />
          TasksApp
        </Link>
        <ul className="flex space-x-6 items-center">
          <li>
            <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-200">
              Home
            </Link>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/missions" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Tasks
                </Link>
              </li>
              <li>
                <Link to="/profile" className="flex items-center text-gray-300 hover:text-white transition-colors duration-200">
                  
                  Profile
                </Link>
              </li>
              <li>
                <button
                  onClick={logout}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-semibold transition-colors duration-200"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="text-gray-300 hover:text-white transition-colors duration-200">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold transition-colors duration-200">
                  Signup
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;