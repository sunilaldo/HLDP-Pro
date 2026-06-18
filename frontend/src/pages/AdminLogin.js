import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import '../Admin.css';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const history = useHistory();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Mock generic admin auth check
    if (email === 'admin@hldp.com' && password === 'admin123') {
      const adminData = {
        id: 1,
        email: email,
        name: 'Super Admin',
        role: 'admin'
      };
      
      login(adminData);
      // Let's store a specific flag as well
      localStorage.setItem('isAdmin', 'true');
      history.push('/admin/dashboard');
    } else {
      setError('Invalid admin credentials. (Try admin@hldp.com / admin123)');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#f5f7f4]">
      <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-lg border-t-4 border-[#3b8f03]">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800">HLDP Admin Console</h2>
          <p className="text-gray-500 mt-2">Sign in to manage the platform</p>
        </div>
        
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
              Email Address
            </label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#3b8f03] focus:ring-1 focus:ring-[#3b8f03]"
              id="email"
              type="email"
              placeholder="admin@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#3b8f03] focus:ring-1 focus:ring-[#3b8f03]"
              id="password"
              type="password"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              className="w-full admin-btn-primary font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
              type="submit"
            >
              Sign In to Dashboard
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
