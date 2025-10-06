import { ArrowRight, Award, Briefcase, GraduationCap, Brain, Mail } from 'lucide-react';
import profileData from '../data/profile.json';
import statsData from '../data/stats.json';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const quickLinks = [
    { id: 'achievements', label: 'View Achievements', icon: Award },
    { id: 'experience', label: 'Work Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'ai-governance', label: 'AI Governance Focus', icon: Brain },
    { id: 'contact', label: 'Get In Touch', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            {profileData.name}
          </h1>
          <p className="text-xl sm:text-2xl text-gray-600 mb-2">
            {profileData.title}
          </p>
          <p className="text-lg sm:text-xl text-blue-600 font-medium mb-6">
            {profileData.subtitle}
          </p>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            {profileData.bio}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {statsData.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Quick Links
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="flex items-center justify-between p-6 border-2 border-gray-200 rounded-xl hover:border-blue-600 hover:bg-blue-50 transition-all group"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className="text-blue-600" size={24} />
                    <span className="font-medium text-gray-900">
                      {link.label}
                    </span>
                  </div>
                  <ArrowRight
                    className="text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all"
                    size={20}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
