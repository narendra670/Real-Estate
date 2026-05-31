import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaBed, FaBath, FaMapMarkerAlt } from 'react-icons/fa';
import { formatPrice, getPropertyTypeColor, getStatusColor } from '../utils/helpers';

const PropertyCard = ({ property }) => {
  const {
    _id,
    title,
    price,
    location,
    area,
    bedrooms,
    bathrooms,
    images,
    ownerName,
    type,
    status,
    featured,
  } = property;

  const imgSrc = images?.[0] || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800';

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <Image
          src={imgSrc}
          alt={title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <span className={`px-2 py-1 rounded-md text-xs font-semibold ${getPropertyTypeColor(type)}`}>
            {type === 'rent' ? 'For Rent' : 'For Sale'}
          </span>
          {featured && (
            <span className="px-2 py-1 rounded-md text-xs font-semibold bg-purple-100 text-purple-800">
              Featured
            </span>
          )}
        </div>
        <span className={`absolute top-3 right-3 px-2 py-1 rounded-md text-xs font-semibold ${getStatusColor(status)}`}>
          {status.charAt(0).toUpperCase() + status.slice(1)}
        </span>
      </div>

      <div className="p-4">
        <div className="flex items-center text-gray-500 text-xs mb-2">
          <FaMapMarkerAlt className="mr-1 text-primary-500" />
          <span>{location}</span>
        </div>

        <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-1">{title}</h3>

        <div className="flex items-center text-gray-600 text-sm mb-3">
          {bedrooms > 0 && (
            <span className="flex items-center mr-3">
              <FaBed className="mr-1" /> {bedrooms} Beds
            </span>
          )}
          {bathrooms > 0 && (
            <span className="flex items-center mr-3">
              <FaBath className="mr-1" /> {bathrooms} Baths
            </span>
          )}
          <span>{area}</span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t">
          <div>
            <p className="text-primary-600 font-bold text-lg">{formatPrice(price)}</p>
            <p className="text-gray-500 text-xs">{ownerName}</p>
          </div>
          <Link
            href={`/property/${_id}`}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
