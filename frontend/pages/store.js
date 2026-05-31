import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaShoppingCart, FaTag, FaStar, FaArrowRight, FaCheck } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 1,
    name: 'Premium Home Inspection Kit',
    price: '₹2,499',
    originalPrice: '₹3,999',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600',
    rating: 4.5,
    category: 'Tools',
  },
  {
    id: 2,
    name: 'Property Valuation Report',
    price: '₹999',
    originalPrice: '₹1,999',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600',
    rating: 4.8,
    category: 'Services',
  },
  {
    id: 3,
    name: 'Interior Design Consultation',
    price: '₹4,999',
    originalPrice: '₹7,999',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600',
    rating: 4.6,
    category: 'Services',
  },
  {
    id: 4,
    name: 'Legal Document Assistance',
    price: '₹1,499',
    originalPrice: '₹2,999',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600',
    rating: 4.7,
    category: 'Services',
  },
  {
    id: 5,
    name: 'Smart Home Security Pack',
    price: '₹8,999',
    originalPrice: '₹12,999',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600',
    rating: 4.4,
    category: 'Electronics',
  },
  {
    id: 6,
    name: 'Furniture Starter Pack',
    price: '₹15,999',
    originalPrice: '₹24,999',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600',
    rating: 4.3,
    category: 'Furniture',
  },
  {
    id: 7,
    name: 'Moving & Packing Service',
    price: '₹5,999',
    originalPrice: '₹8,999',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
    rating: 4.9,
    category: 'Services',
  },
  {
    id: 8,
    name: 'Home Cleaning Kit Pro',
    price: '₹1,999',
    originalPrice: '₹2,999',
    image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=600',
    rating: 4.2,
    category: 'Tools',
  },
  {
    id: 9,
    name: 'Energy Efficiency Upgrade',
    price: '₹9,999',
    originalPrice: '₹14,999',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600',
    rating: 4.5,
    category: 'Services',
  },
  {
    id: 10,
    name: 'Home Office Setup Pack',
    price: '₹12,999',
    originalPrice: '₹19,999',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600',
    rating: 4.7,
    category: 'Furniture',
  },
  {
    id: 11,
    name: 'Smart Thermostat Bundle',
    price: '₹6,499',
    originalPrice: '₹9,999',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600',
    rating: 4.4,
    category: 'Electronics',

  },
  {
    id: 12,
    name: 'Home Warranty Plan',
    price: '₹3,499',
    originalPrice: '₹5,999',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=600',
    rating: 4.6,
    category: 'Services',
  },
  {
    id: 13,
    name: 'Outdoor Furniture Set',
    price: '₹18,999',
    originalPrice: '₹29,999',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600',
    rating: 4.3,
    category: 'Furniture',
  },
  {
    id: 14,
    name: 'Home Automation Starter Kit',
    price: '₹7,999',
    originalPrice: '₹11,999',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=600',
    rating: 4.5,
    category: 'Electronics',
  },
  {
    id: 15,
    name: 'Professional Moving Service',
    price: '₹9,999',
    originalPrice: '₹14,999',
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=600',
    rating: 4.8,
    category: 'Services',
  },
  {
    id: 16,
    name: 'Home Decor & Design Package',
    price: '₹14,999',
    originalPrice: '₹22,999',
    image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=600',
    rating: 4.4,
    category: 'Design ',
  },
  {
    id: 17,
    name: 'Smart Lighting Bundle',
    price: '₹5,499',
    originalPrice: '₹8,999',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600',
    rating: 4.6,
    category: 'Electronics',
  },
  {
    id: 18,
    name: 'Home Maintenance Service',
    price: '₹4,999',
    originalPrice: '₹7,999',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=600',
    rating: 4.7,
    category: 'Services',
  },
  {
    id: 19,
    name: 'Luxury Sofa Set',
    price: '₹25,999',
    originalPrice: '₹39,999',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=600',
    rating: 4.3,
    category: 'Furniture',
  },
  {
    id: 20,
    name: 'Advanced Home Security System',
    price: '₹12,999',
    originalPrice: '₹19,999',
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=600',
    rating: 4.5,
    category: 'Electronics',    
  },
  {
    id: 21,
    name: 'Eco-Friendly Cleaning Kit',
    price: '₹1,499',  
    originalPrice: '₹2,499',
    image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=600',
    rating: 4.2,
    category: 'Tools',
  },
  {
    id: 22,
    name: 'Home Energy Audit Service',
    price: '₹3,999',
    originalPrice: '₹6,999',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600',
    rating: 4.5,
    category: 'Services',
  },
  {
    id: 23,
    name: 'Ergonomic Home Office Chair',
    price: '₹7,999',
    originalPrice: '₹11,999',
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600',
    rating: 4.7,
    category: 'Furniture',
  },
  {
    id: 24,
    name: 'Smart Doorbell Camera',
    price: '₹4,499',
    originalPrice: '₹6,999',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600',
    rating: 4.6,
    category: 'Electronics',
  }
];

export default function Store() {
  const { addStoreItem } = useCart();
  const [addedIds, setAddedIds] = useState(new Set());

  const handleAddToCart = (product) => {
    addStoreItem(product);
    setAddedIds((prev) => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedIds((prev) => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 1500);
  };

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            EstateHub <span className="text-yellow-400">Store</span>
          </h1>
          <p className="text-primary-200 max-w-2xl mx-auto text-sm sm:text-base">
            Everything you need for your new home - from inspection tools to interior design
          </p>
        </div>
      </section>

      <section className="py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8">
            {['All', 'Services', 'Tools', 'Furniture', 'Electronics'].map((cat) => (
              <button
                key={cat}
                className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-300 hover:border-primary-500 hover:text-primary-600 transition-colors"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-red-500 text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1">
                      <FaTag /> {Math.round((1 - parseFloat(product.price.replace(/[₹,]/g, '')) / parseFloat(product.originalPrice.replace(/[₹,]/g, ''))) * 100)}% OFF
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-xs text-gray-500 mb-1">{product.category}</p>
                  <h3 className="font-semibold text-gray-900 text-sm mb-2">{product.name}</h3>
                  <div className="flex items-center gap-1 text-yellow-400 text-sm mb-2">
                    <FaStar />
                    <span className="text-gray-600 text-xs">{product.rating}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-primary-600 font-bold">{product.price}</span>
                    <span className="text-gray-400 text-sm line-through">{product.originalPrice}</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`w-full py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                      addedIds.has(product.id)
                        ? 'bg-green-500 text-white'
                        : 'bg-primary-600 text-white hover:bg-primary-700'
                    }`}
                  >
                    {addedIds.has(product.id) ? (
                      <><FaCheck /> Added</>
                    ) : (
                      <><FaShoppingCart /> Add to Cart</>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
