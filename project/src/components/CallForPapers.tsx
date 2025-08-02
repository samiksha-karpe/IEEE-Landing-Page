import React from 'react';
import { FileText, Upload, Search, Award, Download, ExternalLink } from 'lucide-react';

const CallForPapers = () => {
  const steps = [
    {
      icon: FileText,
      title: 'Prepare Manuscript',
      description: 'Follow IEEE format guidelines for paper preparation'
    },
    {
      icon: Upload,
      title: 'Submit via EasyChair',
      description: 'Upload your paper through our submission portal'
    },
    {
      icon: Search,
      title: 'Peer Review',
      description: 'Your paper will undergo rigorous peer review'
    },
    {
      icon: Award,
      title: 'Publication',
      description: 'Accepted papers will be published in indexed journals'
    }
  ];

  const guidelines = [
    'Papers must be original and not published elsewhere',
    'Maximum 6 pages in IEEE format',
    'Papers must be in English',
    'Plagiarism check will be performed',
    'At least one author must register for the conference',
    'Papers will be published in IEEE Xplore (pending approval)'
  ];

  return (
    <section id="papers" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Call for Papers</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Submit your research contributions to ICITET-2026 and share your innovations with the global community
          </p>
        </div>

        {/* Submission Process */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Submission Process</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="text-center">
                  <div className="relative">
                    <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h4>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Submission Guidelines */}
          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Submission Guidelines</h3>
            <ul className="space-y-4">
              {guidelines.map((guideline, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{guideline}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-4">Important Links</h4>
              <div className="space-y-3">
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-800">
                  <Download className="w-4 h-4" />
                  <span>Download Paper Template</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-blue-600 hover:text-blue-800">
                  <ExternalLink className="w-4 h-4" />
                  <span>IEEE Author Guidelines</span>
                </a>
              </div>
            </div>
          </div>

          {/* Submission Portal */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-6">Submit Your Paper</h3>
            <p className="text-blue-100 mb-8">
              Ready to submit your research? Use our easy submission portal powered by EasyChair.
            </p>
            
            <div className="space-y-6">
              <div className="bg-white/10 rounded-lg p-6">
                <h4 className="font-semibold mb-3">Paper Categories</h4>
                <ul className="text-blue-100 text-sm space-y-2">
                  <li>• Full Research Papers (6 pages)</li>
                  <li>• Short Papers (4 pages)</li>
                  <li>• Industry Track Papers (4 pages)</li>
                  <li>• Poster Presentations (2 pages)</li>
                </ul>
              </div>
              
              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 px-6 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2">
                <Upload className="w-5 h-5" />
                <span>Submit via EasyChair</span>
              </button>
              
              <p className="text-center text-blue-200 text-sm">
                Submission deadline: <strong>15 April 2026</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Publication Information */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Publication Opportunities</h3>
            <p className="text-gray-600 max-w-3xl mx-auto">
              All accepted papers will be considered for publication in prestigious journals and conference proceedings
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">IEEE Xplore</h4>
              <p className="text-gray-600 text-sm">Selected papers in IEEE Xplore Digital Library</p>
            </div>
            
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Journal Publication</h4>
              <p className="text-gray-600 text-sm">Extended versions in indexed journals</p>
            </div>
            
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Scopus Indexed</h4>
              <p className="text-gray-600 text-sm">Conference proceedings in Scopus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallForPapers;