import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, Sun, Moon } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useThemeStore } from '../store/useThemeStore';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { items } = useCartStore();
  const { isDarkMode, toggleDarkMode } = useThemeStore();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-800 dark:text-white">
              MODERN<span className="text-blue-600">STORE</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition">Home</Link>
            <Link to="/products" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition">Shop</Link>
            <Link to="/admin" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition">Admin</Link>
            
            <button 
              onClick={toggleDarkMode}
              className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/cart" className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={toggleDarkMode}
              className="p-2 text-gray-600 dark:text-gray-300"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 dark:text-gray-300">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-800 border-t border-gray-100 dark:border-slate-700 pb-4 px-4">
          <div className="flex flex-col space-y-4 pt-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-600 dark:text-gray-300">Home</Link>
            <Link to="/products" onClick={() => setIsOpen(false)} className="text-gray-600 dark:text-gray-300">Shop</Link>
            <Link to="/admin" onClick={() => setIsOpen(false)} className="text-gray-600 dark:text-gray-300">Admin</Link>
            <Link to="/cart" onClick={() => setIsOpen(false)} className="flex items-center text-gray-600 dark:text-gray-300">
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
