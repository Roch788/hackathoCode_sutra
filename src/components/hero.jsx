import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png'
});

function HeroSection() {
  return (
    <section className="bg-white py-8 md:py-12" id="home">
      <div className="max-w-6xl mx-auto px-4 md:px-8 flex flex-col-reverse md:flex-row items-center gap-4 md:gap-8">
        {/* Left Side - Content */}
        <div className="w-full md:w-1/2 space-y-3 md:space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Smart Emergency Healthcare <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">Network</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Connect patients, hospitals, and ambulances in real-time to reduce emergency response time and save lives.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 md:gap-3 pt-2">
            <button className="px-6 sm:px-8 py-2.5 md:py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-md hover:shadow-lg text-sm md:text-base">
              Find Emergency Care
            </button>
            <button className="px-6 sm:px-8 py-2.5 md:py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors duration-300 shadow-md hover:shadow-lg text-sm md:text-base">
               Emergency SOS
            </button>
          </div>

          {/* Features List */}
          <ul className="space-y-2 pt-2">
            {[
              'Real-time hospital data',
              'Instant ambulance dispatch',
              'Smart emergency recommendations',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-700 text-sm md:text-base">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side - Real-time Map */}
        <div className="w-full md:w-1/2 relative z-0">
          <div className="w-full h-48 sm:h-56 md:h-96 rounded-2xl border border-blue-100/50 shadow-lg overflow-hidden">
            <MapContainer 
              center={[22.7196, 75.8577]} 
              zoom={12} 
              style={{ width: '100%', height: '100%' }}
              zoomControl={false}
              scrollWheelZoom={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
              />
              {/* Ambulance Location */}
              <Marker position={[22.7250, 75.8600]}>
                <Popup>Ambulance Unit - Active</Popup>
              </Marker>
              {/* Coverage Area */}
              <Circle center={[22.7196, 75.8577]} radius={2000} color="blue" weight={2} opacity={0.3} fillOpacity={0.1} />
            </MapContainer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
