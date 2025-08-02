import React from 'react';
import { Calendar, MapPin, Download, FileText, UserPlus } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-20  bg-gradient-to-r from-blue-600 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            ICITET-2026
          </h1>
          <h2 className="text-xl md:text-2xl font-light mb-8 text-blue-100">
            4th International Conference on Innovative Trends in Engineering and Technology
          </h2>
          
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-12">
            <div className="flex items-center space-x-2 text-lg">
              <Calendar className="w-6 h-6" />
              <span>17–19 June 2026</span>
            </div>
            <div className="flex items-center space-x-2 text-lg">
              <MapPin className="w-6 h-6" />
              <span>KJCOEMR Campus, Pune, India</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2">
              <UserPlus className="w-5 h-5" />
              <span>Register Now</span>
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Submit Paper</span>
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Brochure</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative Wave */}
      <div className="relative">
        <svg className="w-full h-12 text-blue-700" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M1200 120L0 16.48V0h1200v120z" fill="white"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;