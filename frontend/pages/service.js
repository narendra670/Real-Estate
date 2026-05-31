import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaHome, FaSearch, FaHandshake, FaFileContract, FaTools, FaShieldAlt, FaArrowRight, FaCheckCircle, FaClipboardList, FaKey, FaChartLine } from 'react-icons/fa';

const services = [
  {
    icon: FaSearch,
    title: 'Property Search',
    description: 'Comprehensive property search across all major cities in India. Find your perfect home with our advanced filtering system.',
  },
  {
    icon: FaHome,
    title: 'Rental Services',
    description: 'Hassle-free rental services including tenant verification, rent agreements, and property management.',
  },
  {
    icon: FaHandshake,
    title: 'Buying & Selling',
    description: 'Expert assistance in buying and selling properties with transparent pricing and legal support.',
  },
  {
    icon: FaFileContract,
    title: 'Legal Documentation',
    description: 'Complete legal documentation support including title verification, sale deeds, and registration.',
  },
  {
    icon: FaClipboardList,
    title: 'Property Valuation',
    description: 'Accurate property valuation services to help you make informed decisions about pricing.',
  },
  {
    icon: FaTools,
    title: 'Interior Design',
    description: 'Professional interior design consultation to transform your new property into a dream home.',
  },
  {
    icon: FaShieldAlt,
    title: 'Insurance Services',
    description: 'Comprehensive property insurance solutions to protect your investment.',
  },
  {
    icon: FaChartLine,
    title: 'Investment Advisory',
    description: 'Expert real estate investment advice to maximize your returns in the property market.',
  },
  {
    icon: FaKey,
    title: 'Property Management',
    description: 'End-to-end property management services including maintenance, tenant handling, and rent collection.',
  },
];

const process = [
  { step: '1', title: 'Search', description: 'Browse our extensive property listings' },
  { step: '2', title: 'Visit', description: 'Schedule site visits to shortlisted properties' },
  { step: '3', title: 'Negotiate', description: 'Get the best deal with our expert negotiators' },
  { step: '4', title: 'Close', description: 'Hassle-free documentation and move-in' },
];

export default function Service() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-yellow-400">Services</span>
          </h1>
          <p className="text-primary-200 max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive real estate solutions tailored to your needs
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                  <service.icon className="text-2xl text-primary-600" />
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 lg:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              How It <span className="text-primary-600">Works</span>
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">Simple 4-step process to get your dream property</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {process.map((item) => (
              <div key={item.step} className="text-center relative">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 lg:p-12 text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">Need a Custom Service?</h2>
            <p className="text-primary-100 mb-6 max-w-xl mx-auto text-sm sm:text-base">
              Contact us for personalized real estate solutions tailored to your specific requirements.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-primary-700 px-8 py-3 rounded-xl font-semibold hover:bg-primary-50 transition-colors"
            >
              Get in Touch <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
