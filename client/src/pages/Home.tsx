import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, ShieldCheck, Truck } from 'lucide-react';
import { productApi } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Skeleton from '../components/Skeleton';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getAll().then(products => {
      setFeaturedProducts(products.slice(0, 4));
      setLoading(false);
    });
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
        {[
          { icon: <Truck size={32} />, title: 'Free Shipping', desc: 'On all orders over $100', color: 'blue' },
          { icon: <ShieldCheck size={32} />, title: 'Secure Payment', desc: '100% secure checkout', color: 'green' },
          { icon: <ShoppingBag size={32} />, title: 'Easy Returns', desc: '30-day money-back guarantee', color: 'purple' },
        ].map((f, i) => (
          <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex flex-col items-center text-center transition-colors">
            <div className={`bg-${f.color}-50 dark:bg-${f.color}-900/20 p-4 rounded-full text-${f.color}-600 dark:text-${f.color}-400 mb-4`}>
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-2 dark:text-white">{f.title}</h3>
            <p className="text-gray-500 dark:text-gray-400">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Products</h2>
          <Link to="/products" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center">
            View All <ArrowRight className="ml-1" size={18} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-square w-full rounded-xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-8 w-1/2" />
              </div>
            ))
          ) : (
            featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
