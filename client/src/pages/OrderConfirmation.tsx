import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

const OrderConfirmation = () => {
  return (
    <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100 max-w-2xl mx-auto">
      <div className="flex justify-center mb-8">
        <div className="bg-green-100 p-6 rounded-full text-green-600 animate-bounce">
          <CheckCircle size={64} />
        </div>
      </div>
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Order Confirmed!</h1>
      <p className="text-xl text-gray-500 mb-8 px-6">
        Thank you for your purchase. We've received your order and are getting it ready for shipment. 
        You'll receive a confirmation email shortly.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center px-6">
        <Link 
          to="/products"
          className="flex items-center justify-center bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
        >
          Continue Shopping <ArrowRight className="ml-2" size={20} />
        </Link>
        <Link 
          to="/"
          className="flex items-center justify-center border border-gray-200 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-50 transition"
        >
          <Package className="mr-2" size={20} /> View All Products
        </Link>
      </div>
      
      <p className="mt-12 text-gray-400 text-sm">
        Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
      </p>
    </div>
  );
};

export default OrderConfirmation;
