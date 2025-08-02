import React from 'react';
import { DollarSign, Users, GraduationCap, Globe, Eye } from 'lucide-react';

const Registration = () => {
 const registrationFees = [
  {
    category: 'IEEE Member (Faculty)',
    icon: DollarSign,
    domestic: '₹7,000 ',
    international: '$130',
    color: 'bg-blue-500'
  },
  {
    category: 'Non-IEEE Member (Faculty)',
    icon: Users,
    domestic: '₹9,000 ',
    international: '$150',
    color: 'bg-green-500'
  },
  {
    category: 'IEEE Student Member',
    icon: GraduationCap,
    domestic: '₹6,000 ',
    international: '$100',
    color: 'bg-purple-500'
  },
  {
    category: 'Fellow - Industries',
    icon: Globe,
    domestic: '₹12,000 ',
    international: '$175',
    color: 'bg-red-500'
  },
  {
    category: 'Non-IEEE Student',
    icon: GraduationCap,
    domestic: '₹7,000 ',
    international: '$130',
    color: 'bg-orange-500'
  },
  {
    category: 'Attendees',
    icon: Eye,
    domestic: '₹2,000 ',
    international: '$50',
    color: 'bg-teal-500'
  }
];


  return (
    <section id="registration" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Registration</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Choose your registration category and join us at ICITET-2026
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Category</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Domestic (INR)</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">International (USD)</th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {registrationFees.map((fee, index) => {
                const IconComponent = fee.icon;
                return (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 ${fee.color} rounded-full flex items-center justify-center`}>
                          <IconComponent className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-medium text-gray-900">{fee.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-2xl font-bold text-gray-900">{fee.domestic}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-2xl font-bold text-gray-900">{fee.international}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
                        Register
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Registration Includes</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Access to all technical sessions</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Conference kit and materials</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Refreshments and lunch</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Certificate of participation</span>
              </li>
              <li className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <span className="text-gray-700">Networking opportunities</span>
              </li>
            </ul>
          </div>

          <div className="bg-green-50 rounded-xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Early Bird Discount</h3>
            <div className="text-center">
              <p className="text-6xl font-bold text-green-600 mb-2">20%</p>
              <p className="text-xl font-semibold text-gray-900 mb-4">OFF</p>
              <p className="text-gray-700 mb-6">
                Register before <strong>1st April 2026</strong> and save 20% on registration fees
              </p>
              <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
                Register Early
              </button>
            </div>
          </div>
        </div> */}

        <div className="mt-12 text-center">
          <div className="bg-gray-100 rounded-xl p-6">
            <p className="text-gray-600 text-sm">
              All registration fees are inclusive of applicable taxes (Incl 18% GST). 
             
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Registration;