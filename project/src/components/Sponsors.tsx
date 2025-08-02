import React from 'react';
import { Award, Building, Globe, Handshake } from 'lucide-react';

const Sponsors = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Sponsors & Partners</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            ICITET-2026 is supported by leading organizations committed to advancing engineering and technology
          </p>
        </div>

        {/* Sponsor Categories */}
        <div className="space-y-16">
          {/* Title Sponsors */}
          <div>
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Title Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-50 rounded-xl p-12 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-20 h-20 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">IEEE</h4>
                <p className="text-gray-600">Institute of Electrical and Electronics Engineers</p>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-12 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-20 h-20 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-6">
                  <Building className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">TechCorp Industries</h4>
                <p className="text-gray-600">Leading Technology Solutions Provider</p>
              </div>
            </div>
          </div>

          {/* Gold Sponsors */}
          <div>
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Gold Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-yellow-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">InnovateTech</h4>
                <p className="text-gray-600 text-sm">AI & Robotics Solutions</p>
              </div>
              
              <div className="bg-yellow-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">SmartSystems Inc.</h4>
                <p className="text-gray-600 text-sm">IoT & Smart Infrastructure</p>
              </div>
              
              <div className="bg-yellow-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className="w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Handshake className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">GreenEnergy Corp</h4>
                <p className="text-gray-600 text-sm">Sustainable Technology</p>
              </div>
            </div>
          </div>

          {/* Supporting Organizations */}
          <div>
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Supporting Organizations</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                'IEEE Computer Society',
                'ACM India',
                'ISTE',
                'Computer Society of India',
                'Institution of Engineers',
                'NASSCOM',
                'TiE Pune',
                'Maharashtra Chamber'
              ].map((org, index) => (
                <div key={index} className="bg-gray-100 rounded-lg p-6 text-center hover:bg-gray-200 transition-colors duration-200">
                  <div className="w-12 h-12 bg-gray-400 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-medium text-gray-700">{org}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sponsorship CTA */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Become a Sponsor</h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Join us as a sponsor and showcase your organization to leading researchers, 
            academics, and industry professionals from around the world.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
              Sponsorship Package
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
              Contact Sponsor Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;