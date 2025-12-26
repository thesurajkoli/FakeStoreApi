import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Outlet, Link } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';
import { LogOut, ShoppingBag } from 'lucide-react';

const Layout = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center text-xl font-bold text-gray-800">
            <ShoppingBag className="mr-2" />
            
          </Link>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Hello, {user?.username}</span>
            <button
              onClick={handleLogout}
              className="flex items-center text-gray-600 hover:text-red-600 transition duration-300"
            >
              <LogOut size={20} className="mr-1" />
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
