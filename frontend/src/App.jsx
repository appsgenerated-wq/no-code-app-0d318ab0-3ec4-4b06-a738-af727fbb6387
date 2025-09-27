import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './LandingPage';
import DashboardPage from './DashboardPage';
import { testBackendConnection } from './services/apiService.js';
import './index.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [backendConnected, setBackendConnected] = useState(false);
  const manifest = new Manifest();

  useEffect(() => {
    const checkConnectionAndSession = async () => {
      console.log('🚀 [APP] Starting backend connection test...');
      const result = await testBackendConnection();
      setBackendConnected(result.success);

      if (result.success) {
        console.log('✅ [APP] Backend connection successful. Checking for active session...');
        try {
          const userSession = await manifest.from('User').me();
          if (userSession) {
            setCurrentUser(userSession);
            setCurrentScreen('dashboard');
            console.log('✅ [APP] Active session found for:', userSession.email);
          }
        } catch (error) {
          console.log('ℹ️ [APP] No active session found.');
          setCurrentUser(null);
        }
      } else {
        console.error('❌ [APP] Backend connection failed:', result.error);
      }
    };

    checkConnectionAndSession();
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const userRecord = await manifest.from('User').me();
      setCurrentUser(userRecord);
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setCurrentUser(null);
    setProducts([]);
    setCurrentScreen('landing');
  };

  const loadProducts = async () => {
    if (!backendConnected) return;
    try {
      const response = await manifest.from('Product').find({ 
        include: ['vendor', 'categories'],
        sort: { createdAt: 'desc' } 
      });
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to load products:', error);
    }
  };

  const createProduct = async (productData) => {
    try {
      const newProduct = await manifest.from('Product').create(productData);
      // Refetch products to get the latest list including the new one with relationships
      await loadProducts();
    } catch (error) {
      console.error('Failed to create product:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className={`text-sm font-medium ${backendConnected ? 'text-gray-700' : 'text-red-600'}`}>
          {backendConnected ? 'Backend Connected' : 'Connection Failed'}
        </span>
      </div>

      {currentScreen === 'landing' || !currentUser ? (
        <LandingPage onLogin={handleLogin} />
      ) : (
        <DashboardPage 
          user={currentUser} 
          products={products} 
          onLogout={handleLogout} 
          onLoadProducts={loadProducts}
          onCreateProduct={createProduct}
        />
      )}
    </div>
  );
}

export default App;
