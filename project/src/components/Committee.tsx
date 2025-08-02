import React, { useState } from 'react';
import { Users, Crown, Star, Award } from 'lucide-react';

const Committee = () => {
  const [activeTab, setActiveTab] = useState('convener');

  const committees = {
    convener: [
      {
        name: 'Dr. Suhas Khot',
        designation: 'Conference Convener',
        institution: 'KJCOEMR, Pune',
     
      }
    ],
    tpc: [
      {
        name: 'Dr. Nikita Kulkarni',
        designation: 'Technical Program Chair',
        institution: 'KJCOEMR, Pune',
       
      },
      {
        name: 'Dr. Shankar Amalraj',
        designation: 'Technical Program Chair',
        institution: 'KJCOEMR, Pune',
       
      },
       {
        name: 'Dr. Pramod Chavan',
        designation: 'Technical Program Chair',
        institution: 'KJCOEMR, Pune',
   
      },
       {
        name: 'Prof. Rahimraja G. Shaikh',
        designation: 'Technical Program Chair',
        institution: 'KJCOEMR, Pune',
      
      }
    ],
    technical: [
      {
        name: 'Dr. Prajakta deshmukh',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
     {
        name: 'Dr. Atul Pujari',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Sunita Deshmukh',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Neha Shahare',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Prof. Gayatri Patil',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Prof. Mohit Shakya',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Aparna Hambarde',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Rajendra Zope',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Hema Koli',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Vivek Korde',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Sangita Thakre',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Meenekshi Patil',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Rohit Gowde',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Samir Potdar',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Dr. Shaveta Thakral',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      },
      {
        name: 'Prof. Abhishek Taware',
        designation: 'Technical Program Committee',
        institution: 'KJCOEMR, Pune',
      }

    ]
  };

  const tabs = [
    { id: 'convener', name: 'Convener', icon: Crown },
    { id: 'tpc', name: 'Technical Program Chair', icon: Star },
    { id: 'technical', name: 'Technical Committee', icon: Award }
  ];

  return (
    <section id="committee" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Organizing Committee</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Meet the distinguished academics and researchers organizing ICITET-2026
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-12">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 mx-2 mb-4 rounded-lg font-semibold transition-colors duration-200 ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-blue-50'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Committee Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {committees[activeTab as keyof typeof committees].map((member, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                  <p className="text-blue-600 font-semibold">{member.designation}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-2">{member.institution}</p>
              <a href={`mailto:${member.email}`} className="text-blue-600 hover:text-blue-800 text-sm">
                {member.email}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Advisory Board</h3>
          <p className="text-gray-600 mb-6">
            Our advisory board comprises eminent researchers and industry leaders who provide strategic guidance
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. Parag Kalkar</p>
    <p className="text-gray-600">Pro Vice Chancellor, Savitribai Phule Pune University</p>
    <p className="text-xs text-blue-600">Program Committee Chair</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. Mukul S. Sutaone</p>
    <p className="text-gray-600">Director, IIIT Allahabad</p>
    <p className="text-xs text-blue-600">Keynote Speaker & Session Moderator</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. Anand Devadurai</p>
    <p className="text-gray-600">Director, Intelligence & Computing, King Khalid University</p>
    <p className="text-xs text-blue-600">Keynote Speaker & Session Moderator</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. P. W. Wani</p>
    <p className="text-gray-600">Ex Dean, College of Engineering Pune</p>
    <p className="text-xs text-blue-600">Paper Reviewer & Panelist</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. P. B. Mane</p>
    <p className="text-gray-600">Principal, AISSMS, Pune</p>
    <p className="text-xs text-blue-600">Paper Reviewer & Panelist</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. Liangjing Yang</p>
    <p className="text-gray-600">Professor, University of Illinois, USA</p>
    <p className="text-xs text-blue-600">Paper Reviewer & Panelist</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. Santosh Singh</p>
    <p className="text-gray-600">Atlas SkillTech University, Mumbai</p>
    <p className="text-xs text-blue-600">Technical Support Lead</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. Petros Voulgaris</p>
    <p className="text-gray-600">University of Nevada, USA</p>
    <p className="text-xs text-blue-600">Technical Support Lead</p>
  </div>
  <div className="p-4 bg-gray-50 rounded-lg">
    <p className="font-semibold">Dr. T. Kesavadas</p>
    <p className="text-gray-600">University of Albany, New York, USA</p>
    <p className="text-xs text-blue-600">Editorial Oversight of Proceedings</p>
  </div>
</div>

        </div>
      </div>
    </section>
  );
};

export default Committee;