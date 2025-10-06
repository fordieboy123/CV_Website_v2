import { Briefcase, Calendar, CheckCircle } from 'lucide-react';
import experienceData from '../data/experience.json';

export default function Experience() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Briefcase className="text-white" size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Work Experience
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional journey in governance, risk management, and compliance
          </p>
        </div>

        <div className="space-y-8">
          {experienceData.map((job, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                <div className="mb-4 sm:mb-0">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {job.role}
                  </h2>
                  <p className="text-lg text-blue-600 font-medium">
                    {job.organization}
                  </p>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 bg-gray-100 px-4 py-2 rounded-lg">
                  <Calendar size={18} />
                  <span className="font-medium">
                    {job.startDate} - {job.endDate}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                {job.highlights.map((highlight, hIndex) => (
                  <div key={hIndex} className="flex items-start space-x-3">
                    <CheckCircle
                      className="text-green-600 flex-shrink-0 mt-0.5"
                      size={20}
                    />
                    <p className="text-gray-700 leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
