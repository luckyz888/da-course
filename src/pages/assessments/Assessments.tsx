import React from 'react';
import { Link } from 'react-router-dom';
import assessments from '../../data/assessments/assessments';

const Assessments: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">测评列表</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assessments.map((assessment) => (
          <div key={assessment.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h2 className="text-xl font-semibold mb-2">{assessment.title}</h2>
            <p className="text-gray-600 mb-4">{assessment.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">
                {assessment.questions.length} 道题 | 及格分数: {assessment.passingScore}
              </span>
              <Link 
                to={`/assessments/${assessment.id}`} 
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
              >
                开始测评
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Assessments;