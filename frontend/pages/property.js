import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import PropertyCard from '../components/PropertyCard';
import MapModal from '../components/MapModal';
import { getProperties } from '../utils/api';
import { FaSearch, FaFilter, FaMapMarkedAlt, FaTimes } from 'react-icons/fa';

export default function Property() {
  const router = useRouter();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    type: '',
    category: '',
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [photosLoading, setPhotosLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = { ...filters };
        if (search) params.search = search;
        Object.keys(params).forEach(key => {
          if (!params[key]) delete params[key];
        });
        const data = await getProperties(params);
        setProperties(data.data || []);
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, [filters, search]);

  useEffect(() => {
    const fetchPhotos = async () => {
      setPhotosLoading(true);
      try {
        const res = await fetch('https://api.pexels.com/v1/search?query=house&per_page=20', {
          headers: { Authorization: process.env.NEXT_PUBLIC_PEXELS_API_KEY },
        });
        const data = await res.json();
        setPhotos(data.photos || []);
      } catch {
        setPhotos([]);
      } finally {
        setPhotosLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  useEffect(() => {
    if (router.query.type) {
      setFilters(prev => ({ ...prev, type: router.query.type }));
    }
    if (router.query.category) {
      setFilters(prev => ({ ...prev, category: router.query.category }));
    }
  }, [router.query]);

  const clearFilters = () => {
    setFilters({ type: '', category: '', minPrice: '', maxPrice: '', bedrooms: '' });
    setSearch('');
  };

  const hasFilters = Object.values(filters).some(v => v) || search;

  return (
    <>
      <section className="bg-gradient-to-br from-primary-900 to-primary-800 text-white py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
              Find Your <span className="text-yellow-400">Perfect Property</span>
            </h1>
            <p className="text-primary-200 text-sm sm:text-base">Browse through our extensive collection of properties</p>
          </div>

          <div className="max-w-2xl mx-auto relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by location, title, or description..."
              className="w-full pl-12 pr-4 py-3 rounded-xl text-gray-900 outline-none text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl text-sm font-medium hover:bg-white/20 transition-colors border border-white/20"
            >
              <FaFilter /> Filters {hasFilters ? '(Active)' : ''}
            </button>
            <button
              onClick={() => setShowMap(true)}
              className="flex items-center gap-2 bg-yellow-400 text-gray-900 px-4 py-2 rounded-xl text-sm font-medium hover:bg-yellow-300 transition-colors"
            >
              <FaMapMarkedAlt /> View on Map
            </button>
            {hasFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 bg-red-500/20 text-red-300 px-4 py-2 rounded-xl text-sm font-medium hover:bg-red-500/30 transition-colors"
              >
                <FaTimes /> Clear Filters
              </button>
            )}
          </div>
        </div>
      </section>

      {showFilters && (
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Types</option>
                <option value="rent">For Rent</option>
                <option value="sale">For Sale</option>
              </select>
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Categories</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
                <option value="commercial">Commercial</option>
                <option value="land">Plot/Land</option>
              </select>
              <select
                value={filters.bedrooms}
                onChange={(e) => setFilters({ ...filters, bedrooms: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">Bedrooms</option>
                <option value="1">1+ BHK</option>
                <option value="2">2+ BHK</option>
                <option value="3">3+ BHK</option>
                <option value="4">4+ BHK</option>
              </select>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                placeholder="Min Price (₹)"
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                placeholder="Max Price (₹)"
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
        </div>
      )}

      <section className="py-8 lg:py-12 bg-gray-50 min-h-[400px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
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
          ) : properties.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No properties found matching your criteria.</p>
              <button onClick={clearFilters} className="mt-4 text-primary-600 hover:underline font-medium">
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-gray-600 mb-6 text-sm">{properties.length} properties found</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="py-8 lg:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">House Gallery</h2>
          <p className="text-gray-500 text-sm mb-6">Beautiful houses from around the world</p>
          {photosLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : photos.length === 0 ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 text-center">
              <p className="text-yellow-700 text-sm">
                Add your Pexels API key in <code className="bg-yellow-100 px-2 py-0.5 rounded">.env.local</code>:<br />
                <code className="bg-yellow-100 px-2 py-0.5 rounded font-mono">NEXT_PUBLIC_PEXELS_API_KEY=your_key_here</code>
              </p>
              <p className="text-yellow-600 text-xs mt-2">
                Get a free key at <a href="https://www.pexels.com/api/" target="_blank" rel="noopener noreferrer" className="underline">pexels.com/api</a>
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo) => (
                <a
                  key={photo.id}
                  href={photo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100"
                >
                  <img
                    src={photo.src?.medium}
                    alt={photo.alt || 'House image'}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xs truncate">{photo.photographer}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>

      <MapModal
        isOpen={showMap}
        onClose={() => setShowMap(false)}
        coordinates={{ lat: 20.5937, lng: 78.9629 }}
        title="Properties Across India"
      />
    </>
  );
}
