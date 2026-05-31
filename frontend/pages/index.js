import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import HeroSection from '../components/HeroSection';
import PropertyCard from '../components/PropertyCard';
import Testimonials from '../components/Testimonials';
import { getProperties } from '../utils/api';
import { FaHandshake, FaShieldAlt, FaClock, FaRupeeSign, FaArrowRight, FaMapMarkedAlt } from 'react-icons/fa';

export default function Home() {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getProperties({ featured: 'true' });
        setFeaturedProperties(data.data || []);
      } catch (error) {
        console.error('Error fetching featured:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const features = [
    { icon: FaHandshake, title: 'Trusted Service', desc: '10+ years of excellence in real estate' },
    { icon: FaShieldAlt, title: 'Secure Deals', desc: '100% legal and transparent transactions' },
    { icon: FaClock, title: 'Quick Process', desc: 'Fast documentation and move-in ready' },
    { icon: FaRupeeSign, title: 'Best Prices', desc: 'Competitive rates with no hidden charges' },
  ];

  return (
    <>
      <HeroSection />

      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors group">
                <div className="w-14 h-14 mx-auto bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                  <feature.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 lg:mb-12">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                Featured <span className="text-primary-600">Properties</span>
              </h2>
              <p className="text-gray-600 mt-2">Handpicked properties just for you</p>
            </div>
            <Link
              href="/property"
              className="hidden sm:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              View All <FaArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-xl overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-200" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="h-8 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProperties.slice(0, 6).map((property) => (
                <PropertyCard key={property._id} property={property} />
              ))}
            </div>
          )}

          <div className="text-center mt-8 sm:hidden">
            <Link
              href="/property"
              className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              View All Properties <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-primary-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
            Find Properties Anywhere in <span className="text-yellow-400">India</span>
          </h2>
          <p className="text-primary-200 mb-8 max-w-2xl mx-auto text-sm sm:text-base">
            Explore properties across all major cities with our interactive map. Click below to see the full map view.
          </p>
          <Link
            href="/property"
            className="inline-flex items-center gap-2 bg-yellow-400 text-gray-900 px-8 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition-colors"
          >
            <FaMapMarkedAlt className="text-xl" />
            Explore on Map
          </Link>
        </div>
      </section>

      <Testimonials />

      <section className="py-12 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              Ready to Find Your Dream Home?
            </h2>
            <p className="text-primary-100 mb-8 max-w-xl mx-auto text-sm sm:text-base">
              Get in touch with our experts today and let us help you find the perfect property.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/property"
                className="bg-white text-primary-700 px-8 py-3 rounded-xl font-semibold hover:bg-primary-50 transition-colors"
              >
                Browse Properties
              </Link>
              <Link
                href="/contact"
                className="bg-transparent border-2 border-white px-8 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
