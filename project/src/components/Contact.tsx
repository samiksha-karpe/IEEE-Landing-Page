import React from 'react';
import { Mail, Phone, MapPin, Clock, Building, User } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      details: 'nikitakulkarni.kjcoemr@kjei.edu.in',
      link: 'mailto:nikitakulkarni.kjcoemr@kjei.edu.in'
    },
    {
      icon: Phone,
      title: 'Phone',
      details: '+91 91752 95782',
      link: 'tel:+919175295782'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: 'KJ College of Engineering & Management Research, Pune, Maharashtra, India',
      link: '#'
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: 'Monday - Friday: 9:00 AM - 6:00 PM IST',
      link: '#'
    }
  ];

  const departments = [
    {
      title: 'General Inquiries',
      contact: 'Dr. Amit Sharma',
      email: 'info.icitet2026@kjei.edu.in',
      phone: '+91 20 1234 5678'
    },
    {
      title: 'Registration',
      contact: 'Ms. Priya Patel',
      email: 'registration.icitet2026@kjei.edu.in',
      phone: '+91 20 1234 5679'
    },
    {
      title: 'Technical Program',
      contact: 'Dr. Vinod Patil',
      email: 'technical.icitet2026@kjei.edu.in',
      phone: '+91 20 1234 5680'
    },
    {
      title: 'Sponsorship',
      contact: 'Mr. Rajesh Kumar',
      email: 'sponsors.icitet2026@kjei.edu.in',
      phone: '+91 20 1234 5681'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Get in touch with us for any questions about ICITET-2026
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Get in Touch</h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{info.title}</h4>
                      {info.link.startsWith('#') ? (
                        <p className="text-gray-600">{info.details}</p>
                      ) : (
                        <a href={info.link} className="text-blue-600 hover:text-blue-800">
                          {info.details}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-12 p-6 bg-blue-50 rounded-xl">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Building className="w-5 h-5 mr-2 text-blue-600" />
                About the Venue
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                KJ College of Engineering & Management Research is a premier educational institution 
                located in Pune, Maharashtra. The college provides state-of-the-art facilities 
                including modern auditoriums, seminar halls, and accommodation facilities for 
                conference attendees.
              </p>
            </div>
          </div>

          {/* Department Contacts */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Department Contacts</h3>
            <div className="space-y-6">
              {departments.map((dept, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{dept.title}</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <User className="w-4 h-4" />
                      <span className="text-sm">{dept.contact}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <a href={`mailto:${dept.email}`} className="text-blue-600 hover:text-blue-800 text-sm">
                        {dept.email}
                      </a>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <a href={`tel:${dept.phone.replace(/\s/g, '')}`} className="text-blue-600 hover:text-blue-800 text-sm">
                        {dept.phone}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Location Map Placeholder */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Venue Location</h3>
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg font-medium">Interactive Map</p>
                <p className="text-gray-500 text-sm">
                  KJ College of Engineering & Management Research<br />
                  Pune, Maharashtra, India
                </p>
              </div>
            </div>
            <div className="p-6 bg-gray-50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Nearest Airport</h4>
                  <p className="text-gray-600 text-sm">Pune International Airport (15 km)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Railway Station</h4>
                  <p className="text-gray-600 text-sm">Pune Junction (12 km)</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">City Center</h4>
                  <p className="text-gray-600 text-sm">Pune City Center (10 km)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;