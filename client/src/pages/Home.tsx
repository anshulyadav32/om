import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { productApi } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    productApi.getAll().then(products => setFeaturedProducts(products.slice(0, 4)));
  }, []);

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative h-[500px] rounded-3xl overflow-hidden bg-gray-900 text-white">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1600" 
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Elevate Your <span className="text-blue-400">Lifestyle</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
            Discover our curated collection of premium essentials designed for modern living.
          </p>
          <Link 
            to="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center transition-all transform hover:scale-105"
          >
            Shop Now <ArrowRight className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="bg-blue-50 p-4 rounded-full text-blue-600 mb-4">
            <Truck size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
          <p className="text-gray-500">On all orders over $100</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="bg-green-50 p-4 rounded-full text-green-600 mb-4">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Secure Payment</h3>
          <p className="text-gray-500">100% secure checkout</p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <div className="bg-purple-50 p-4 rounded-full text-purple-600 mb-4">
            <ShoppingBag size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Easy Returns</h3>
          <p className="text-gray-500">30-day money-back guarantee</p>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
          <Link to="/products" className="text-blue-600 font-semibold hover:underline flex items-center">
            View All <ArrowRight className="ml-1" size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
