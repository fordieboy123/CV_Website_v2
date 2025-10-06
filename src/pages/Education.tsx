import { GraduationCap, Award } from 'lucide-react';
import educationData from '../data/education.json';

export default function Education() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <GraduationCap className="text-white" size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Education
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Academic qualifications and notable achievements
          </p>
        </div>

        <div className="space-y-6">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="mb-4 lg:mb-0">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {edu.degree}
                  </h2>
                  <p className="text-lg text-blue-600 font-medium mb-1">
                    {edu.field}
                  </p>
                  <p className="text-gray-600">{edu.institution}</p>
                </div>
                <div className="flex flex-col items-start lg:items-end space-y-2">
                  <span className="text-gray-600 font-medium bg-gray-100 px-4 py-2 rounded-lg">
                    Graduated {edu.graduationYear}
                  </span>
                  {edu.honors && (
                    <div className="flex items-center space-x-2 text-green-700 bg-green-50 px-4 py-2 rounded-lg">
                      <Award size={18} />
                      <span className="font-medium">{edu.honors}</span>
                    </div>
                  )}
                </div>
              </div>

              {edu.notableResults && (
                <div className="border-t border-gray-200 pt-4">
                  <p className="text-gray-700 leading-relaxed">
                    <span className="font-semibold">Notable Results: </span>
                    {edu.notableResults}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
