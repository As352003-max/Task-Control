import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    // If a dummy token exists, simulate authenticated state
    if (token === 'dummy-token') {
      setIsAuthenticated(true);
      // Attempt to retrieve user details from localStorage if stored by login/signup
      const storedUser = JSON.parse(localStorage.getItem('user'));
      setUser(storedUser || { username: 'Demo User', fullName: 'Demo User' });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    console.log(`Simulating login for: ${email}`);
    localStorage.setItem('token', 'dummy-token'); // Store a dummy token
    const dummyUser = { username: 'Demo User', fullName: 'Demo User', email: email };
    setUser(dummyUser); // Set a dummy user
    localStorage.setItem('user', JSON.stringify(dummyUser)); // Store dummy user for persistence
    setIsAuthenticated(true);
    return true; // Always return true for immediate success
  };

  // Updated signature to accept fullName and confirmPassword
  const signup = async (fullName, username, email, password, confirmPassword) => {
    console.log(`Simulating signup for: Full Name: ${fullName}, Username: ${username}, Email: ${email}`);
    // *** No actual authentication setting or token storage for signup (as per previous instructions) ***
    // localStorage.setItem('token', 'dummy-token');
    // setIsAuthenticated(true);
    // setUser({ username: username }); // Don't set user as authenticated immediately for signup

    alert(`Signed up successfully! Welcome, ${fullName || username}!`); // Show success message with full name
    return true; // Still return true to indicate the *action* was "successful"
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user'); // Also remove user data
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl text-gray-700">
        Loading...
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);