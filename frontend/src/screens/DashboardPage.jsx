import React, { useEffect, useState } from 'react';
import config from './constants.js';

const DashboardPage = ({ user, products, onLogout, onLoadProducts, onCreateProduct }) => {
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '' });

  useEffect(() => {
    onLoadProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) {
      alert('Product name and price are required.');
      return;
    }
    await onCreateProduct({ 
      ...newProduct, 
      price: parseFloat(newProduct.price) 
    });
    setNewProduct({ name: '', description: '', price: '' });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Market Dashboard</h1>
            <p className="text-sm text-gray-600">Welcome back, {user.name}! ({user.role})</p>
          </div>
          <div className="flex items-center space-x-4">
             <a 
              href={`${config.BACKEND_URL}/admin`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-block bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-300 transition"
            >
              Admin Panel
            </a>
            <button 
              onClick={onLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Add New Product</h2>
              <form onSubmit={handleCreateProduct} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="E.g., Handcrafted Mug"
                    value={newProduct.name}
                    onChange={handleInputChange}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price (USD)</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    placeholder="E.g., 24.99"
                    value={newProduct.price}
                    onChange={handleInputChange}
                    className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    step="0.01"
                    min="0"
                    required
                  />
                </div>
                 <div>
                  <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    id="description"
                    name="description"
                    placeholder="Describe your product..."
                    value={newProduct.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="mt-1 w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                  Add Product
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Products</h2>
              {products.length === 0 ? (
                <p className="text-gray-500 text-center py-8">You haven't added any products yet. Use the form to get started!</p>
              ) : (
                <div className="space-y-4">
                  {products.map(product => (
                    <div key={product.id} className="border border-gray-200 rounded-lg p-4 flex items-center space-x-4">
                      <div className="w-20 h-20 bg-gray-100 rounded flex-shrink-0">
                        {product.image?.thumbnail ? (
                            <img src={product.image.thumbnail} alt={product.name} className="w-full h-full object-cover rounded" />
                        ) : (
                           <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>
                        )}
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-semibold text-gray-800">{product.name}</h3>
                        <p className="text-gray-600 text-sm truncate">{product.description || 'No description'}</p>
                        <p className="text-xs text-gray-500">Vendor: {product.vendor?.name || 'Unknown'}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-bold text-lg text-green-600">{formatCurrency(product.price)}</p>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${product.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                          {product.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
