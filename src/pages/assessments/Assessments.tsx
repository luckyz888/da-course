import React from 'react';
import { Link } from 'react-router-dom';
import assessments from '../../data/assessments/assessments';

const Assessments: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">测评</h1>
      <p className="text-gray-600 mb-8">每个测评包含60道题目：30道单选题（每题2分）、15道多选题（每题3分）、15道判断题（每题2分），总分105分。</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {assessments.map((assessment) => {
          const singleChoice = assessment.questions.filter(q => q.type === 'single-choice').length;
          const multipleChoice = assessment.questions.filter(q => q.type === 'multiple-choice').length;
          const trueFalse = assessment.questions.filter(q => q.type === 'true-false').length;
          const totalScore = assessment.questions.reduce((sum, q) => sum + q.points, 0);
          
          return (
            <div key={assessment.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold mb-2">{assessment.title}</h2>
              <p className="text-gray-600 mb-4 text-sm">{assessment.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                  单选 {singleChoice}题
                </span>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                  多选 {multipleChoice}题
                </span>
                <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">
                  判断 {trueFalse}题
                </span>
              </div>
              
              <div className="flex justify-between items-center text-sm text-gray-500 mb-4">
                <span>总分: {totalScore}分</span>
                <span>及格: {assessment.passingScore}分</span>
                <span>时长: {assessment.duration}分钟</span>
              </div>
              
              <Link 
                to={`/assessments/${assessment.id}`} 
                className="block w-full text-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors font-medium"
              >
                开始测评
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Assessments;
