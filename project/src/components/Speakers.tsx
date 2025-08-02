import React from 'react';
import { MapPin, Award, Building } from 'lucide-react';

const Speakers = () => {
  const speakers = [
  {
    name: 'Dr. Anand Deva Durai',
    designation: 'Director, Intelligence Computing Centre',
    institution: 'Department of Computer Science, King Khalid University, Saudi Arabia',
    image: 'https://loop.frontiersin.org/images/profile-default.png',
    expertise: 'Artificial Intelligence, Intelligent Computing',
    keynote: 'Advancements in Intelligent Computing and AI',
    contact: '+966553899419',
    email: 'anandevadurai@gmail.com',
    homepage: 'https://loop.frontiersin.org/people/1519806/overview'
  },
  {
    name: 'Prof. Mukul S. Sutaone',
    designation: 'Director',
    institution: 'IIIT Allahabad, Prayagraj (U.P.-India)',
    image: 'https://www.iiita.ac.in/static/images/people/default.jpg',
    expertise: 'Telecommunication, Signal Processing, Engineering Education',
    keynote: 'Innovation in Engineering Education and Technology Leadership',
    homepage: 'https://www.iiita.ac.in/institute/message_from_director/'
  }
];

  return (
    <section id="speakers" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Keynote Speakers</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Learn from world-renowned experts and thought leaders in engineering and technology
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 ">
          {speakers.map((speaker, index) => (
            <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
              
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{speaker.name}</h3>
                <p className="text-blue-600 font-semibold mb-1">{speaker.designation}</p>
                
                <div className="flex items-center text-gray-600 text-sm mb-3">
                  <Building className="w-4 h-4 mr-1" />
                  <span>{speaker.institution}</span>
                </div>
                
                <div className="flex items-center text-gray-600 text-sm mb-4">
                  <Award className="w-4 h-4 mr-1" />
                  <span>{speaker.expertise}</span>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 text-sm mb-1">Keynote Topic:</h4>
                  <p className="text-blue-700 text-sm font-medium">"{speaker.keynote}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-6">More speakers to be announced soon!</p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200">
            Propose a Speaker
          </button>
        </div>
      </div>
    </section>
  );
};

export default Speakers;