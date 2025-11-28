import React from 'react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user } = useAuth(); // Get user data from context

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 p-6 flex items-center justify-center">
      <div className="container mx-auto max-w-2xl bg-white rounded-lg shadow-xl p-8 animate-fade-in-down">
        <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-8">
          My Profile
        </h1>

        <div className="flex flex-col items-center mb-8">
          <img
            src="https://png.pngtree.com/png-vector/20230831/ourmid/pngtree-man-avatar-image-for-profile-png-image_9197911.png" // Placeholder user avatar
            alt="User Avatar"
            className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-lg transform transition-transform duration-300 hover:scale-105"
          />
          <h2 className="text-3xl font-bold text-gray-700 mt-4">{user?.username || 'Guest User'}</h2>
          <p className="text-gray-500 text-lg">{user?.email || 'guest@example.com'}</p>
        </div>

        <div className="space-y-6">
          {/* Profile Details Section */}
          <div className="bg-gray-100 p-6 rounded-lg shadow-md animate-fade-in delay-200">
            <h3 className="text-xl font-semibold text-gray-700 mb-3 border-b pb-2">Account Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
              <p><span className="font-medium text-gray-800">Username:</span> {user?.username || 'N/A'}</p>
              <p><span className="font-medium text-gray-800">Email:</span> {user?.email || 'N/A'}</p>
              <p><span className="font-medium text-gray-800">Account Type:</span> Standard</p>
              <p><span className="font-medium text-gray-800">Member Since:</span> Jan 2023</p>
            </div>
          </div>

          {/* Settings / Actions Section */}
          <div className="bg-gray-100 p-6 rounded-lg shadow-md animate-fade-in delay-400">
            <h3 className="text-xl font-semibold text-gray-700 mb-3 border-b pb-2">Settings & Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                Update Personal Info
              </button>
              <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2v5a2 2 0 01-2 2h-2a2 2 0 01-2-2v-5a2 2 0 012-2h2z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 22v-3"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2a2 2 0 012 2v3a2 2 0 01-2 2h-2a2 2 0 01-2-2V4a2 2 0 012-2h2z"></path></svg>
                Change Password
              </button>
              <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-md transition-colors duration-200 flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;