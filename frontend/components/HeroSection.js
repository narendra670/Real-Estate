import React from 'react';
import Link from 'next/link';
import { FaSearch, FaHome, FaBuilding, FaShoppingBag } from 'react-icons/fa';
import Image from 'next/image';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1920"
          alt="Hero Background"
          fill
          className="object-cover opacity-20"
          priority
          sizes="100vw"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Find Your <span className="text-yellow-400">Dream Home</span> Today
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Explore premium properties for rent and sale across India. Your perfect home is just a click away.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12">
            <Link
              href="/property?type=rent"
              className="w-full sm:w-auto bg-white text-primary-700 px-6 py-3 rounded-xl font-semibold hover:bg-primary-50 transition-colors flex items-center justify-center gap-2"
            >
              <FaHome /> Rent a Home
            </Link>
            <Link
              href="/property?type=sale"
              className="w-full sm:w-auto bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors flex items-center justify-center gap-2"
            >
              <FaBuilding /> Buy Property
            </Link>
            <Link
              href="/store"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
            >
              <FaShoppingBag /> Visit Store
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 lg:gap-6 max-w-4xl mx-auto">
          {[
            { number: '500+', label: 'Properties' },
            { number: '200+', label: 'Happy Clients' },
            { number: '50+', label: 'Cities' },
            { number: '98%', label: 'Satisfaction' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20"
            >
              <p className="text-2xl sm:text-3xl font-bold text-yellow-400">{stat.number}</p>
              <p className="text-primary-200 text-xs sm:text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
