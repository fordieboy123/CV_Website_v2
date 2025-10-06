import { Mail, Phone, MapPin, Download } from 'lucide-react';
import profileData from '../data/profile.json';

export default function Contact() {
  const handleDownloadCV = () => {
    alert('CV download functionality - connect this to your actual CV file');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Mail className="text-white" size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Interested in discussing AI governance or exploring opportunities? Let's connect.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-md p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Information
            </h2>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Mail className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Email</p>
                  <a
                    href={`mailto:${profileData.email}`}
                    className="text-lg text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    {profileData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Phone className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Phone</p>
                  <a
                    href={`tel:${profileData.phone.replace(/\s/g, '')}`}
                    className="text-lg text-gray-900 hover:text-blue-600 transition-colors"
                  >
                    {profileData.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <MapPin className="text-blue-600" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium mb-1">Location</p>
                  <p className="text-lg text-gray-900">{profileData.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Download My CV
            </h3>
            <p className="text-blue-100 mb-6">
              Get a detailed overview of my experience, qualifications, and achievements
            </p>
            <button
              onClick={handleDownloadCV}
              className="inline-flex items-center space-x-3 bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              <Download size={24} />
              <span>Download CV (PDF)</span>
            </button>
          </div>

          <div className="bg-blue-50 rounded-xl p-6 mt-8 border-2 border-blue-200">
            <h3 className="font-bold text-gray-900 mb-2">Open to Opportunities</h3>
            <p className="text-gray-700 leading-relaxed">
              I'm particularly interested in roles related to AI governance, AI assurance,
              responsible AI implementation, and positions that combine governance expertise
              with emerging AI technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
