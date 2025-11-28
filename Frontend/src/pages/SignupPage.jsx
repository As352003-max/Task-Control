import React from 'react';
import { Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const { signup } = useAuth();

  const handleSignup = async (fullName, username, email, password, confirmPassword) => {
    await signup(fullName, username, email, password, confirmPassword);
  };

  const handleSocialSignup = (provider) => {
    alert(`Simulating signup with ${provider}... (Feature to be implemented)`);
    signup("Social User", "socialuser", "social@example.com", "password", "password");
  };

  return (
    // ✨ CHANGED THIS LINE ✨
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        backgroundImage: `url(http://googleusercontent.com/image_collection/image_retrieval/16910601481178234426)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="bg-white rounded-lg shadow-2xl overflow-hidden w-full max-w-4xl transform transition-all duration-500 animate-fade-in-up">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Column: Branding/Visuals (Similar to LoginPage) */}
          <div className="hidden lg:flex flex-col items-center justify-center p-8 bg-blue-700 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-pattern opacity-10"></div>
            <img
              src="https://tse3.mm.bing.net/th?id=OIP.52HYRQZVprDQM35LfNjJzwHaEf&pid=Api&P=0&h=180"
              alt="Signup Illustration"
              className="w-48 h-48 mb-6 object-contain animate-float"
            />
            <h2 className="text-4xl font-extrabold mb-4 text-center leading-tight animate-fade-in-left">
              Start Your Journey, Create Your Account!
            </h2>
            <p className="text-lg text-center opacity-90 animate-fade-in-left delay-100">
              Join us and unlock powerful tools for managing your tasks.
            </p>
          </div>

          {/* Right Column: Signup Form & Options */}
          <div className="p-8 lg:p-12 flex flex-col justify-center animate-fade-in-right">
            <AuthForm type="signup" onSubmit={handleSignup} />

            <div className="mt-6 text-center">
              <p className="text-gray-600 mb-4">Or sign up with:</p>
              <div className="flex space-x-4 justify-center">
                <button
                  onClick={() => handleSocialSignup('Google')}
                  className="flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded-md shadow-md hover:bg-red-700 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.24 10.23L12 10.23c-2.3 0-4.17 1.87-4.17 4.17s1.87 4.17 4.17 4.17c2.3 0 4.17-1.87 4.17-4.17S14.54 10.23 12.24 10.23zM12 4.2c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8zM12 18.2c-3.35 0-6.07-2.72-6.07-6.07S8.65 6.07 12 6.07c3.35 0 6.07 2.72 6.07 6.07S15.35 18.2 12 18.2z"></path></svg>
                  Google
                </button>
                <button
                  onClick={() => handleSocialSignup('Facebook')}
                  className="flex items-center justify-center px-4 py-2 bg-blue-700 text-white rounded-md shadow-md hover:bg-blue-800 transition-colors duration-200"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.97 3.61 9.15 8.36 9.87V15h-2.54V12h2.54V9.76c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.19 2.24.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.57V12h2.78l-.45 3h-2.33v6.87C18.39 21.15 22 16.97 22 12z"></path></svg>
                  Facebook
                </button>
              </div>
            </div>

            {/* Link to Login Page */}
            <div className="mt-8 text-center text-gray-700">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 hover:underline font-bold">
                Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;