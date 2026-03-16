import React from 'react';
import { Map, Ambulance, Bed, AlertCircle, BarChart3, Brain } from 'lucide-react';

function FeaturesSection() {
  const features = [
    {
      icon: Map,
      title: 'Live Hospital Map',
    },
    {
      icon: Ambulance,
      title: 'Ambulance Tracking',
    },
    {
      icon: Bed,
      title: 'ICU Bed Monitoring',
    },
    {
      icon: AlertCircle,
      title: 'Emergency SOS',
    },
    {
      icon: BarChart3,
      title: 'Healthcare Analytics',
    },
    {
      icon: Brain,
      title: 'AI Medical Assistant',
    },
  ];

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
            Comprehensive Emergency <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-700">Healthcare Features</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
            MediSync provides all the tools needed for fast, efficient, and reliable emergency medical response.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
            <div key={index} className="bg-white border border-gray-100 rounded-2xl p-4 md:p-6 hover:shadow-lg hover:border-gray-200 transition-all duration-300">
              {/* Icon */}
              <div className="mb-3">
                <IconComponent size={40} className="text-blue-600" strokeWidth={1.5} />
              </div>
              
              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              {/* Accent Line */}
              <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full"></div>
            </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FeaturesSection;
