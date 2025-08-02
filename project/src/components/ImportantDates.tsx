import React from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const ImportantDates = () => {
  const dates = [
    {
      title: 'Abstract Submission',
      date: '15 February 2026',
      icon: Calendar,
      color: 'bg-blue-100 text-blue-600',
      status: 'upcoming'
    },
    {
      title: 'Full Paper Submission',
      date: '15 April 2026',
      icon: Clock,
      color: 'bg-orange-100 text-orange-600',
      status: 'upcoming'
    },
    {
      title: 'Notification of Acceptance',
      date: '20 May 2026',
      icon: AlertCircle,
      color: 'bg-purple-100 text-purple-600',
      status: 'pending'
    },
    {
      title: 'Final Paper Submission',
      date: '31 May 2026',
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600',
      status: 'final'
    },
  ];

  return (
    <section id="dates" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Important Dates</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Mark your calendar with these crucial deadlines for ICITET-2026
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dates.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-xl p-8 text-center hover:shadow-lg transition-shadow duration-300">
                <div className={`w-16 h-16 rounded-full ${item.color} flex items-center justify-center mx-auto mb-6`}>
                  <IconComponent className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-2xl font-bold text-blue-600 mb-2">{item.date}</p>
                <div className="w-12 h-1 bg-blue-200 mx-auto"></div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Conference Dates</h3>
          <p className="text-4xl font-bold mb-2">17–19 June 2026</p>
          <p className="text-blue-200">Three days of innovation, networking, and knowledge sharing</p>
        </div>
      </div>
    </section>
  );
};

export default ImportantDates;