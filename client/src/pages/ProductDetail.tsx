import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import { productApi } from '../services/api';
import { Product } from '../types';
import { useCartStore } from '../store/useCartStore';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCartStore();

  useEffect(() => {
    if (id) {
      productApi.getById(id).then(setProduct).catch(() => navigate('/products'));
    }
  }, [id, navigate]);

  if (!product) return <div className="py-20 text-center">Loading...</div>;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product);
    }
    toast.success(`Added ${quantity} ${product.name} to cart!`);
  };

  return (
    <div className="pb-12">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-600 hover:text-blue-600 mb-8 transition"
      >
        <ArrowLeft size={20} className="mr-2" /> Back to Products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="rounded-3xl overflow-hidden bg-white shadow-sm border border-gray-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div>
            <span className="text-blue-600 font-semibold uppercase tracking-wider text-sm">{product.category}</span>
            <h1 className="text-4xl font-bold text-gray-900 mt-2">{product.name}</h1>
            <div className="flex items-center mt-4 space-x-4">
              <span className="text-3xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
              <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full font-medium">In Stock</span>
            </div>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed">
            {product.description}
          </p>

          <div className="flex items-center space-x-4 pt-4">
            <div className="flex items-center border border-gray-200 rounded-xl px-4 py-2">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2 text-gray-500 hover:text-blue-600">-</button>
              <span className="w-12 text-center font-bold text-lg">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="p-2 text-gray-500 hover:text-blue-600">+</button>
            </div>
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition flex items-center justify-center shadow-lg shadow-blue-200"
            >
              <ShoppingCart className="mr-2" /> Add to Cart
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-gray-100">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <Truck size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Free Delivery</h4>
                <p className="text-xs text-gray-500">Orders over $50</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <RefreshCw size={20} />
              </div>
              <div>
                <h4 className="font-bold text-sm">Easy Returns</h4>
                <p className="text-xs text-gray-500">30 days return policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
