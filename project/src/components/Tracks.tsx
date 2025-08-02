import React from 'react';
import { Building, Cog, Zap, Monitor, Radio, Brain, Beaker } from 'lucide-react';

const Tracks = () => {
  const tracks = [
    {
      title: 'Civil Engineering',
      icon: Building,
      description: 'Structural engineering, transportation, environmental engineering, geotechnical engineering',
      color: 'bg-blue-500'
    },
    {
      title: 'Mechanical Engineering',
      icon: Cog,
      description: 'Manufacturing, thermal systems, materials science, automotive engineering',
      color: 'bg-green-500'
    },
    {
      title: 'Electrical Engineering',
      icon: Zap,
      description: 'Power systems, renewable energy, electrical machines, smart grids',
      color: 'bg-yellow-500'
    },
    {
      title: 'Computer Engineering',
      icon: Monitor,
      description: 'Software engineering, data structures, algorithms, cybersecurity',
      color: 'bg-purple-500'
    },
    {
      title: 'Electronics & Telecommunication',
      icon: Radio,
      description: 'Signal processing, communications, embedded systems, VLSI design',
      color: 'bg-red-500'
    },
    {
      title: 'AI Applications',
      icon: Brain,
      description: 'Machine learning, deep learning, computer vision, natural language processing',
      color: 'bg-indigo-500'
    },
    {
      title: 'Engineering Science',
      icon: Beaker,
      description: 'Applied mathematics, physics, chemistry, interdisciplinary research',
      color: 'bg-teal-500'
    }
  ];

  return (
    <section id="tracks" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Conference Tracks</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            ICITET-2026 welcomes research papers across diverse engineering and technology domains
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tracks.map((track, index) => {
            const IconComponent = track.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className={`${track.color} p-6 text-white`}>
                  <div className="flex items-center space-x-4">
                    <IconComponent className="w-8 h-8" />
                    <h3 className="text-xl font-bold">{track.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 leading-relaxed">{track.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Submission Guidelines</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Original Research</h4>
                <p className="text-gray-600 text-sm">Submit original, unpublished research work</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Peer Review</h4>
                <p className="text-gray-600 text-sm">All papers undergo rigorous peer review</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">3</span>
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Publication</h4>
                <p className="text-gray-600 text-sm">Accepted papers published in indexed journals</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tracks;