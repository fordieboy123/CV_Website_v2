import { Award, TrendingUp } from 'lucide-react';
import achievementsData from '../data/achievements.json';

export default function Achievements() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Award className="text-white" size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Key Achievements
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Demonstrable impact across governance, compliance, and operational excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievementsData.map((achievement, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow border-l-4 border-blue-600"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 flex-1">
                  {achievement.title}
                </h3>
                <div className="flex items-center space-x-1 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-sm font-medium ml-4">
                  <TrendingUp size={16} />
                  <span>{achievement.year}</span>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
