import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HiX } from 'react-icons/hi';
import { FaTrash } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, loading } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold text-gray-900 text-lg">
            Your Cart ({cartItems.length})
          </h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
            <HiX className="text-xl" />
          </button>
        </div>

        <div className="p-4 overflow-y-auto" style={{ height: 'calc(100% - 140px)' }}>
          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 mb-4">Your cart is empty</p>
              <Link
                href="/property"
                onClick={onClose}
                className="text-primary-600 hover:underline font-medium"
              >
                Browse Properties
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div
                  key={item.property?._id}
                  className="flex gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="relative w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden">
                    <Image
                      src={item.property?.images?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=200'}
                      alt={item.property?.title}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.property?.title}
                    </p>
                    <p className="text-xs text-gray-500">{item.property?.location}</p>
                    <p className="text-sm font-bold text-primary-600 mt-1">
                      {formatPrice(item.property?.price)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.property?._id)}
                    disabled={loading}
                    className="p-1 text-red-400 hover:text-red-600 self-center"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
            <Link
              href="/cart"
              onClick={onClose}
              className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors text-center block"
            >
              View Cart & Book Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
