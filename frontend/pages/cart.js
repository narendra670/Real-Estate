import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaTrash, FaArrowLeft, FaShoppingBag, FaMinus, FaPlus, FaStore } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import BookingModal from '../components/BookingModal';

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart, loading, storeItems, removeStoreItem, updateStoreItemQuantity, clearStoreCart } = useCart();
  const [showBooking, setShowBooking] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const handleBookNow = (property) => {
    setSelectedProperty(property);
    setShowBooking(true);
  };

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold">
                Your <span className="text-yellow-400">Cart</span>
              </h1>
              <p className="text-primary-200 mt-1 text-sm sm:text-base">
                {cartItems.length} {cartItems.length === 1 ? 'property' : 'properties'} saved
              </p>
            </div>
            <Link
              href="/property"
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/20 transition-colors border border-white/20"
            >
              <FaArrowLeft /> Continue Browsing
            </Link>
          </div>
        </div>
      </section>

      <section className="py-8 lg:py-12 min-h-[400px]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl shadow-sm">
              <FaShoppingBag className="text-5xl text-gray-300 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
              <p className="text-gray-500 mb-6">Start adding properties to your cart</p>
              <Link
                href="/property"
                className="inline-block bg-primary-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-primary-700 transition-colors"
              >
                Browse Properties
              </Link>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600 text-sm">{cartItems.length} properties in cart</p>
                <button
                  onClick={clearCart}
                  className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                >
                  <FaTrash /> Clear All
                </button>
              </div>

              <div className="space-y-4">
                {cartItems.map((item) => {
                  const property = item.property;
                  if (!property) return null;
                  return (
                    <div
                      key={property._id}
                      className="bg-white rounded-xl shadow-sm border p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow"
                    >
                      <div className="relative h-40 sm:h-28 sm:w-40 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={property.images?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400'}
                          alt={property.title}
                          fill
                          className="object-cover"
                          sizes="160px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link href={`/property/${property._id}`}>
                          <h3 className="font-semibold text-gray-900 hover:text-primary-600 transition-colors">
                            {property.title}
                          </h3>
                        </Link>
                        <p className="text-gray-500 text-sm mt-1">{property.location}</p>
                        <div className="flex items-center gap-3 mt-2 text-sm text-gray-600">
                          <span>{property.bedrooms > 0 ? `${property.bedrooms} Bed` : ''}</span>
                          <span>{property.area}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            property.type === 'rent' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                          }`}>
                            {property.type === 'rent' ? 'Rent' : 'Sale'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <p className="text-lg font-bold text-primary-600">
                            {formatPrice(property.price)}
                            {property.type === 'rent' && <span className="text-sm text-gray-500 font-normal">/month</span>}
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleBookNow(property)}
                              className="bg-primary-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
                            >
                              Book Now
                            </button>
                            <button
                              onClick={() => removeFromCart(property._id)}
                              disabled={loading}
                              className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {storeItems.length > 0 && (
            <div className="mt-10">
              <div className="flex items-center gap-2 mb-4">
                <FaStore className="text-primary-600" />
                <h2 className="text-xl font-semibold text-gray-900">Store Items</h2>
              </div>
              <div className="flex justify-between items-center mb-4">
                <p className="text-gray-600 text-sm">{storeItems.length} item{storeItems.length !== 1 ? 's' : ''} in cart</p>
                <button
                  onClick={clearStoreCart}
                  className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1"
                >
                  <FaTrash /> Clear All
                </button>
              </div>
              <div className="space-y-4">
                {storeItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-sm border p-4 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className="relative h-40 sm:h-28 sm:w-40 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="160px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900">{item.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                      <div className="flex items-center gap-1 text-yellow-400 text-sm mt-1">
                        <FaStar />
                        <span className="text-gray-600 text-xs">{item.rating}</span>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div>
                          <span className="text-lg font-bold text-primary-600">{item.price}</span>
                          <span className="text-gray-400 text-sm line-through ml-2">{item.originalPrice}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border rounded-lg">
                            <button
                              onClick={() => updateStoreItemQuantity(item.id, item.quantity - 1)}
                              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                            >
                              <FaMinus size={12} />
                            </button>
                            <span className="px-3 py-1 text-sm font-medium text-gray-900 border-x">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateStoreItemQuantity(item.id, item.quantity + 1)}
                              className="px-2 py-1 text-gray-600 hover:bg-gray-100"
                            >
                              <FaPlus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => removeStoreItem(item.id)}
                            className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {selectedProperty && (
        <BookingModal
          isOpen={showBooking}
          onClose={() => { setShowBooking(false); setSelectedProperty(null); }}
          property={selectedProperty}
        />
      )}
    </>
  );
}
