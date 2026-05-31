import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from 'next/link';
import { FaBed, FaBath, FaMapMarkerAlt, FaRupeeSign, FaPhone, FaEnvelope, FaStar, FaArrowLeft, FaShoppingCart, FaMapMarkedAlt } from 'react-icons/fa';
import { formatPrice, getPropertyTypeColor, getStatusColor } from '../../utils/helpers';
import { getSingleProperty } from '../../utils/api';
import { useCart } from '../../context/CartContext';
import BookingModal from '../../components/BookingModal';
import MapModal from '../../components/MapModal';
import toast from 'react-hot-toast';

export default function PropertyDetail() {
  const router = useRouter();
  const { id } = router.query;
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const { addToCart, cartItems } = useCart();

  useEffect(() => {
    if (id) {
      const fetchProperty = async () => {
        try {
          const data = await getSingleProperty(id);
          setProperty(data.data);
        } catch (error) {
          toast.error('Property not found');
          router.push('/property');
        } finally {
          setLoading(false);
        }
      };
      fetchProperty();
    }
  }, [id]);

  const handleAddToCart = async () => {
    if (!property) return;
    const result = await addToCart(property._id);
    if (result.success) {
      toast.success('Added to cart!');
    } else {
      toast.error(result.message || 'Error adding to cart');
    }
  };

  const isInCart = cartItems?.some(item => item.property?._id === id);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-64 sm:h-96 bg-gray-200 rounded-xl" />
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-20 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  if (!property) return null;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
        >
          <FaArrowLeft /> Back to Properties
        </button>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div>
            <div className="relative h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden mb-3">
              <Image
                src={property.images?.[selectedImage] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'}
                alt={property.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
            {property.images?.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {property.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === i ? 'border-primary-500' : 'border-transparent'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${property.title} ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex flex-wrap gap-2 mb-3">
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getPropertyTypeColor(property.type)}`}>
                {property.type === 'rent' ? 'For Rent' : 'For Sale'}
              </span>
              <span className={`px-3 py-1 rounded-lg text-xs font-semibold ${getStatusColor(property.status)}`}>
                {property.status.charAt(0).toUpperCase() + property.status.slice(1)}
              </span>
              {property.featured && (
                <span className="px-3 py-1 rounded-lg text-xs font-semibold bg-purple-100 text-purple-800">
                  Featured
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>

            <div className="flex items-center text-gray-500 text-sm mb-4">
              <FaMapMarkerAlt className="mr-1 text-primary-500" />
              <span>{property.location}</span>
            </div>

            <div className="flex items-center gap-4 text-gray-600 text-sm mb-4">
              {property.bedrooms > 0 && (
                <span className="flex items-center gap-1"><FaBed /> {property.bedrooms} Beds</span>
              )}
              {property.bathrooms > 0 && (
                <span className="flex items-center gap-1"><FaBath /> {property.bathrooms} Baths</span>
              )}
              <span>{property.area}</span>
            </div>

            <p className="text-3xl font-bold text-primary-600 mb-6">
              {formatPrice(property.price)}
              {property.type === 'rent' && <span className="text-lg text-gray-500 font-normal">/month</span>}
            </p>

            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">Owner Information</h3>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700"><span className="font-medium">Owner:</span> {property.ownerName}</p>
                <p className="flex items-center gap-2 text-gray-700">
                  <FaPhone className="text-primary-500" />
                  <a href={`tel:${property.ownerContact}`} className="hover:text-primary-600">{property.ownerContact}</a>
                </p>
                <button
                  onClick={() => setShowMap(true)}
                  className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium mt-2"
                >
                  <FaMapMarkedAlt /> View on Map
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setShowBooking(true)}
                className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors"
              >
                Book Now
              </button>
              <button
                onClick={handleAddToCart}
                disabled={isInCart}
                className={`flex-1 px-6 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 ${
                  isInCart
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-primary-50 text-primary-700 hover:bg-primary-100'
                }`}
              >
                <FaShoppingCart />
                {isInCart ? 'In Cart' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-16">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Description</h2>
          <p className="text-gray-600 leading-relaxed">{property.description}</p>
        </div>

        {property.testimonials?.length > 0 && (
          <div className="mt-10 lg:mt-16">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Reviews & Ratings</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {property.testimonials.map((t, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center mb-2">
                    {[...Array(5)].map((_, j) => (
                      <FaStar key={j} className={`${j < t.rating ? 'text-yellow-400' : 'text-gray-200'} text-sm`} />
                    ))}
                  </div>
                  <p className="text-gray-600 text-sm mb-2">"{t.comment}"</p>
                  <p className="text-sm font-medium text-gray-900">- {t.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <BookingModal
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
        property={property}
      />

      <MapModal
        isOpen={showMap}
        onClose={() => setShowMap(false)}
        coordinates={property.mapCoordinates}
        title={property.title}
      />
    </>
  );
}
