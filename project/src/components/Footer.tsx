import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'About Conference', href: '#about' },
    { name: 'Important Dates', href: '#dates' },
    { name: 'Registration', href: '#registration' },
    { name: 'Call for Papers', href: '#papers' },
    { name: 'Committee', href: '#committee' },
    { name: 'Contact', href: '#contact' }
  ];

  const resources = [
    { name: 'Paper Template', href: '#' },
    { name: 'Conference Brochure', href: '#' },
    { name: 'Accommodation', href: '#' },
    { name: 'Travel Information', href: '#' },
    { name: 'Visa Information', href: '#' },
    { name: 'FAQs', href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Conference Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                {/* <span className="text-white font-bold text-xl">IC</sp */}
                  <img src='/images/trinity-logo.png'/>
              </div>
              <div>
                <h3 className="text-2xl font-bold">ICITET-2026</h3>
                <p className="text-gray-400">4th International Conference</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Join us for the 4th International Conference on Innovative Trends in Engineering 
              and Technology, where researchers, academics, and industry professionals come together 
              to explore cutting-edge developments in engineering and technology.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <span className="text-gray-300">KJCOEMR Campus, Pune, India</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a href="mailto:nikitakulkarni.kjcoemr@kjei.edu.in" className="text-gray-300 hover:text-white">
                  nikitakulkarni.kjcoemr@kjei.edu.in
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <a href="tel:+919175295782" className="text-gray-300 hover:text-white">
                  +91 91752 95782
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-300 hover:text-white transition-colors duration-200">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a href={resource.href} className="text-gray-300 hover:text-white transition-colors duration-200">
                    {resource.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex space-x-6 mb-4 md:mb-0">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
            <div className="text-center md:text-right">
              <p className="text-gray-400 text-sm">
                © 2026 ICITET-2026. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs mt-1">
                Organized by KJ College of Engineering & Management Research, Pune
              </p>
            </div>
          </div>
        </div>

        {/* Conference Dates Banner */}
        {/* <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Mark Your Calendar</h3>
          <p className="text-blue-100 text-lg">17–19 June 2026 | Pune, India</p>
        </div> */}
      </div>
    </footer>
  );
};

export default Footer;