import React from 'react';
import Image from 'next/image';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    propertyName: "Modern 3BHK in Whitefield",
    price: "₹45,000/month",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
    rating: 5,
    comment: "Excellent property! Fully furnished and well maintained. The owner was very cooperative throughout the process.",
    ownerName: "Property Owner: Sunita Sharma"
  },
  {
    id: 2,
    name: "Priya Singh",
    propertyName: "Luxury Villa in Electronic City",
    price: "₹85,000/month",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
    rating: 5,
    comment: "Amazing villa with great amenities. The swimming pool and garden are beautifully maintained.",
    ownerName: "Property Owner: Vikram Constructions"
  },
  {
    id: 3,
    name: "Amit Verma",
    propertyName: "Penthouse in Koramangala",
    price: "₹95,000/month",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    rating: 4,
    comment: "Breathtaking views from the terrace! The penthouse is spacious and elegantly designed.",
    ownerName: "Property Owner: Vikramaditya Singh"
  },
  {
    id: 4,
    name: "Ananya Gupta",
    propertyName: "Duplex House in Jayanagar",
    price: "₹55,000/month",
    image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?w=800",
    rating: 5,
    comment: "A perfect family home! The garden is spacious and the neighborhood is very peaceful.",
    ownerName: "Property Owner: Lakshmi Narayan"
  },
  {
    id: 5,
    name: "Suresh Reddy",
    propertyName: "Commercial Office MG Road",
    price: "₹1,20,000/month",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800",
    rating: 4,
    comment: "Prime location office space. Great for business, excellent footfall and visibility.",
    ownerName: "Property Owner: Pradeep Constructions"
  },
  {
    id: 6,
    name: "Neha Kapoor",
    propertyName: "Cozy 2BHK in Indiranagar",
    price: "₹28,000/month",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
    rating: 5,
    comment: "Very cozy and well-maintained apartment. Close to metro and markets. Highly recommended!",
    ownerName: "Property Owner: Arun Mehra"
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 lg:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 lg:mb-14">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            What Our <span className="text-primary-600">Clients Say</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            Real experiences from our valued clients who found their dream properties through us.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.propertyName}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-white font-semibold text-sm">{item.propertyName}</p>
                  <p className="text-primary-300 text-sm font-bold">{item.price}</p>
                </div>
              </div>

              <div className="p-4">
                <FaQuoteLeft className="text-primary-200 text-xl mb-2" />
                <p className="text-gray-600 text-sm mb-3 leading-relaxed line-clamp-3">
                  "{item.comment}"
                </p>

                <div className="flex items-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={`${i < item.rating ? 'text-yellow-400' : 'text-gray-200'} text-sm`}
                    />
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                    <p className="text-gray-500 text-xs">{item.ownerName}</p>
                  </div>
                  <button className="bg-primary-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-primary-700 transition-colors">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
