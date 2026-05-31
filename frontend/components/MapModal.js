import React, { useEffect, useState } from 'react';
import { HiX } from 'react-icons/hi';

const MapModal = ({ isOpen, onClose, coordinates, title }) => {
  const [MapContainer, setMapContainer] = useState(null);
  const [TileLayer, setTileLayer] = useState(null);
  const [Marker, setMarker] = useState(null);
  const [Popup, setPopup] = useState(null);

  const defaultCoords = coordinates || { lat: 20.5937, lng: 78.9629 };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('react-leaflet').then((mod) => {
        setMapContainer(() => mod.MapContainer);
        setTileLayer(() => mod.TileLayer);
        setMarker(() => mod.Marker);
        setPopup(() => mod.Popup);
      });
    }
  }, []);

  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      import('leaflet/dist/leaflet.css');
      import('leaflet').then((L) => {
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
        });
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
      <div className="bg-white rounded-xl w-full max-w-3xl shadow-2xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold text-gray-900">{title || 'Property Location'}</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HiX className="text-xl" />
          </button>
        </div>
        <div className="h-[400px] sm:h-[500px]">
          {MapContainer && (
            <MapContainer
              center={[defaultCoords.lat, defaultCoords.lng]}
              zoom={13}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {Marker && (
                <Marker position={[defaultCoords.lat, defaultCoords.lng]}>
                  {Popup && (
                    <Popup>
                      {title || 'Property Location'}
                    </Popup>
                  )}
                </Marker>
              )}
            </MapContainer>
          )}
          {!MapContainer && (
            <div className="flex items-center justify-center h-full bg-gray-100 rounded-b-xl">
              <p className="text-gray-500">Loading map...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MapModal;
