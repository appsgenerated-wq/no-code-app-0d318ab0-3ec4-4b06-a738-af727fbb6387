import React, { useState } from 'react';
import config from './constants.js';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('vendor@example.com');
  const [password, setPassword] = useState('password');

  const handleDemoLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
          Welcome to MarketApp
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          A modern marketplace platform powered by Manifest.
        </p>

        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Demo Access</h2>
          <form onSubmit={handleDemoLogin} className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email</label>
              <input 
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Email"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input 
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Password"
              />
            </div>
            <p className="text-xs text-gray-500">Use default credentials or sign up for a new account in the admin panel.</p>
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-200"
            >
              Login as Demo Vendor
            </button>
          </form>
          <div className="mt-6">
            <a 
              href={`${config.BACKEND_URL}/admin`} 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block text-center bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition duration-200"
            >
              Admin Panel
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;
