import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaUsers, FaTrophy, FaBuilding, FaHeart } from 'react-icons/fa';

export default function About() {
  const stats = [
    { icon: FaBuilding, number: '500+', label: 'Properties' },
    { icon: FaUsers, number: '200+', label: 'Happy Clients' },
    { icon: FaTrophy, number: '15+', label: 'Awards Won' },
    { icon: FaHeart, number: '98%', label: 'Satisfaction' },
  ];

  const team = [
    { name: 'Rajesh Mehta', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400' },
    { name: 'Priya Sharma', role: 'Managing Director', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400' },
    { name: 'Amit Verma', role: 'Head of Sales', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400' },
    { name: 'Neha Gupta', role: 'Customer Relations', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400' },
  ];

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-yellow-400">EstateHub</span>
          </h1>
          <p className="text-primary-200 max-w-2xl mx-auto text-sm sm:text-base">
            Your trusted partner in real estate since 2015
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?w=800"
                alt="About EstateHub"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                We Help You Find Your <span className="text-primary-600">Dream Property</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                EstateHub is a premier real estate platform dedicated to helping individuals and families find their perfect home. With over a decade of experience in the Indian real estate market, we have successfully facilitated thousands of property transactions across major cities.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our team of experienced professionals is committed to providing transparent, hassle-free real estate services. Whether you are looking for a rental apartment or planning to buy your dream home, EstateHub is here to guide you every step of the way.
              </p>
              <Link
                href="/property"
                className="inline-block bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors"
              >
                Explore Properties
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-white rounded-xl shadow-sm">
                <stat.icon className="text-3xl text-primary-600 mx-auto mb-3" />
                <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stat.number}</p>
                <p className="text-gray-600 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 lg:mb-14">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              Meet Our <span className="text-primary-600">Team</span>
            </h2>
            <p className="text-gray-600 mt-2">Experts who make it happen</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-primary-100 group-hover:ring-primary-300 transition-all">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                </div>
                <h3 className="font-semibold text-gray-900">{member.name}</h3>
                <p className="text-gray-600 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
