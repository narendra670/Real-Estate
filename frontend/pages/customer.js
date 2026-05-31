import React from 'react';
import Image from 'next/image';
import { FaStar, FaQuoteLeft, FaArrowRight, FaUserTie } from 'react-icons/fa';
import Link from 'next/link';

const successStories = [
  {
    name: 'Rohan & Meera Patel',
    location: 'Koramangala, Bangalore',
    property: '3BHK Apartment',
    price: '₹65,00,000',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800',
    story: 'EstateHub helped us find our dream home in just 2 weeks! The team was extremely professional and guided us through every step of the buying process. We are grateful for their support.',
    rating: 5,
  },
  {
    name: 'Anita Singh',
    location: 'Whitefield, Bangalore',
    property: '2BHK for Rent',
    price: '₹28,000/month',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    story: 'As a single professional relocating to Bangalore, I was worried about finding a good rental. EstateHub made it incredibly easy. They found me a beautiful apartment within my budget.',
    rating: 5,
  },
  {
    name: 'Vikram Joshi',
    location: 'MG Road, Bangalore',
    property: 'Commercial Office Space',
    price: '₹1.2 Cr',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800',
    story: 'We needed office space for our startup and EstateHub delivered exactly what we needed. Prime location, great deal, and smooth documentation process.',
    rating: 4,
  },
  {
    name: 'Sunita & Rajesh Agarwal',
    location: 'Jayanagar, Bangalore',
    property: '4BHK Villa',
    price: '₹1.5 Cr',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800',
    story: 'Our family was looking for a spacious villa with a garden. EstateHub showed us several options and helped us negotiate the best price. Highly recommended!',
    rating: 5,
  },
];

export default function Customer() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Our <span className="text-yellow-400">Happy Customers</span>
          </h1>
          <p className="text-primary-200 max-w-2xl mx-auto text-sm sm:text-base">
            Real stories from real people who found their perfect property with us
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
            {successStories.map((story, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="sm:flex">
                  <div className="relative h-48 sm:h-auto sm:w-48 lg:w-56 flex-shrink-0">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 200px"
                    />
                  </div>
                  <div className="p-5 lg:p-6 flex-1">
                    <div className="flex items-center mb-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar
                          key={i}
                          className={`${i < story.rating ? 'text-yellow-400' : 'text-gray-200'} text-sm`}
                        />
                      ))}
                    </div>
                    <FaQuoteLeft className="text-primary-200 text-lg mb-2" />
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">
                      "{story.story}"
                    </p>
                    <div className="border-t pt-3">
                      <p className="font-semibold text-gray-900 text-sm">{story.name}</p>
                      <p className="text-gray-500 text-xs">{story.location}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-gray-500">{story.property}</span>
                        <span className="text-sm font-bold text-primary-600">{story.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-sm">
            <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
              <div className="text-center lg:text-left">
                <FaUserTie className="text-4xl text-primary-600 mx-auto lg:mx-0 mb-4" />
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                  Become Our <span className="text-primary-600">Happy Customer</span>
                </h2>
                <p className="text-gray-600 mb-4 text-sm sm:text-base">
                  Join thousands of satisfied clients who have found their dream properties through EstateHub.
                </p>
                <Link
                  href="/property"
                  className="inline-flex items-center gap-2 bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors"
                >
                  Browse Properties <FaArrowRight />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4 flex-shrink-0">
                {['500+', '200+', '15+', '98%'].map((stat, i) => (
                  <div key={i} className="bg-primary-50 rounded-xl p-4 text-center min-w-[100px]">
                    <p className="text-xl font-bold text-primary-600">{stat}</p>
                    <p className="text-xs text-gray-600">
                      {['Properties', 'Clients', 'Awards', 'Satisfaction'][i]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
