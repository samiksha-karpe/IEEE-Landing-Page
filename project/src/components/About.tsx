import React from 'react';
import { Cpu, Wifi, Cog, Leaf, Users, Globe } from 'lucide-react';

const About = () => {
  const features = [
    { icon: Cpu, title: 'Artificial Intelligence', desc: 'Latest AI applications and research' },
    { icon: Wifi, title: 'IoT & Connectivity', desc: 'Internet of Things innovations' },
    { icon: Cog, title: 'Robotics', desc: 'Advanced robotics systems' },
    { icon: Leaf, title: 'Sustainable Systems', desc: 'Green technology solutions' },
    { icon: Users, title: 'Industry Collaboration', desc: 'Academia-industry partnerships' },
    { icon: Globe, title: 'Global Network', desc: 'International research community' },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">About ICITET-2026</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            The 4th International Conference on Innovative Trends in Engineering and Technology (ICITET-2026) 
            brings together researchers, academicians, and industry professionals to explore cutting-edge 
            developments in engineering and technology. Our focus spans across artificial intelligence, 
            IoT, robotics, sustainable systems, and emerging technologies that shape our future.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Conference Highlights</h3>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">Peer-reviewed paper presentations</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">Keynote sessions by industry leaders</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">Technical workshops and tutorials</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">Networking opportunities</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <span className="text-gray-700">Publication in indexed journals</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-8 text-white">
              <h4 className="text-xl font-bold mb-4">Organized by</h4>
              <p className="text-blue-100 mb-4">
                KJ College of Engineering & Management Research, Pune
              </p>
              <p className="text-sm text-blue-200">
                A premier institution committed to excellence in engineering education and research, 
                fostering innovation and technological advancement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;