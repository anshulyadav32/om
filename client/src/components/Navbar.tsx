import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { items } = useCartStore();
  const cartCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-2xl font-bold text-primary-800">
              MODERN<span className="text-blue-600">STORE</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 transition">Home</Link>
            <Link to="/products" className="text-gray-600 hover:text-blue-600 transition">Shop</Link>
            <Link to="/admin" className="text-gray-600 hover:text-blue-600 transition">Admin</Link>
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 transition">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-4 px-4">
          <div className="flex flex-col space-y-4 pt-4">
            <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-600">Home</Link>
            <Link to="/products" onClick={() => setIsOpen(false)} className="text-gray-600">Shop</Link>
            <Link to="/admin" onClick={() => setIsOpen(false)} className="text-gray-600">Admin</Link>
            <Link to="/cart" onClick={() => setIsOpen(false)} className="flex items-center text-gray-600">
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
