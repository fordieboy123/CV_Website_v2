import { Brain, ArrowRight, BookOpen, Code, Target } from 'lucide-react';
import aiGovernanceData from '../data/aiGovernance.json';
import coursesData from '../data/courses.json';
import skillsData from '../data/skills.json';

export default function AIGovernance() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-full mb-4">
            <Brain className="text-white" size={32} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            AI Governance & Assurance
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bridging governance expertise with responsible AI practices
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex items-center space-x-3 mb-6">
            <Target className="text-blue-600" size={28} />
            <h2 className="text-2xl font-bold text-gray-900">My Motivation</h2>
          </div>
          <p className="text-gray-700 leading-relaxed text-lg">
            {aiGovernanceData.motivation}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Why This Transition Makes Sense
          </h2>
          <div className="space-y-4">
            {aiGovernanceData.whyThisTransition.map((reason, index) => (
              <div key={index} className="flex items-start space-x-3">
                <ArrowRight className="text-blue-600 flex-shrink-0 mt-1" size={20} />
                <p className="text-gray-700 leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>
        </div>

        {coursesData.map((course, index) => (
          <div key={index} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl shadow-md p-8 mb-8 border-2 border-blue-200">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
              <div className="flex items-center space-x-3 mb-4 sm:mb-0">
                <BookOpen className="text-blue-600" size={28} />
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {course.name}
                  </h2>
                  <p className="text-gray-600">
                    {course.platform} • Started {course.startDate}
                  </p>
                </div>
              </div>
              <span className="bg-green-600 text-white px-4 py-2 rounded-full font-medium text-sm inline-block">
                {course.status}
              </span>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              {course.description}
            </p>

            <div className="bg-white rounded-lg p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Code className="text-blue-600" size={20} />
                <h3 className="font-bold text-gray-900">Key Learning Areas</h3>
              </div>
              <ul className="space-y-2">
                {course.keyLearnings.map((learning, lIndex) => (
                  <li key={lIndex} className="flex items-start space-x-3">
                    <span className="text-blue-600 font-bold mt-0.5">•</span>
                    <span className="text-gray-700">{learning}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}

        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            How My Skills Transfer to AI Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(aiGovernanceData.skillMapping).map(([key, value], index) => (
              <div key={index} className="border-l-4 border-blue-600 pl-4">
                <h3 className="font-bold text-gray-900 mb-2 capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Transferable Skills for AI Governance
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-bold text-blue-600 mb-3 text-lg">
                Current Governance Expertise
              </h3>
              <ul className="space-y-2">
                {skillsData.governance.map((skill, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-blue-600 mb-3 text-lg">
                Directly Applicable to AI
              </h3>
              <ul className="space-y-2">
                {skillsData.transferableToAI.map((skill, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-green-600 font-bold">→</span>
                    <span className="text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Future Goals</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aiGovernanceData.futureGoals.map((goal, index) => (
              <div key={index} className="flex items-start space-x-3">
                <span className="text-2xl">→</span>
                <p className="text-white leading-relaxed">{goal}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
