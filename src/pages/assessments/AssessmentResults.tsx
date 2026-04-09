import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AssessmentResult } from '../../data/assessments/assessments';

// 模拟用户成绩数据
const mockResults: AssessmentResult[] = [
  {
    id: '1',
    assessmentId: '1',
    userId: 'user123',
    score: 80,
    maxScore: 100,
    answers: [],
    completedAt: '2023-06-01T12:00:00Z',
  },
  {
    id: '2',
    assessmentId: '2',
    userId: 'user123',
    score: 50,
    maxScore: 60,
    answers: [],
    completedAt: '2023-06-02T14:30:00Z',
  },
  {
    id: '3',
    assessmentId: '1',
    userId: 'user123',
    score: 90,
    maxScore: 100,
    answers: [],
    completedAt: '2023-06-03T10:15:00Z',
  },
];

const AssessmentResults: React.FC = () => {
  const [results] = useState<AssessmentResult[]>(mockResults);

  // 实际应用中，这里应该从数据库获取用户的成绩

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">成绩管理</h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-3 px-4 text-left font-semibold">测评</th>
              <th className="py-3 px-4 text-left font-semibold">得分</th>
              <th className="py-3 px-4 text-left font-semibold">满分</th>
              <th className="py-3 px-4 text-left font-semibold">完成时间</th>
              <th className="py-3 px-4 text-left font-semibold">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {results.map((result) => (
              <tr key={result.id}>
                <td className="py-3 px-4">
                  <Link to={`/assessments/${result.assessmentId}`} className="text-blue-500 hover:underline">
                    测评 {result.assessmentId}
                  </Link>
                </td>
                <td className="py-3 px-4 font-medium">{result.score}</td>
                <td className="py-3 px-4">{result.maxScore}</td>
                <td className="py-3 px-4">
                  {new Date(result.completedAt).toLocaleString()}
                </td>
                <td className="py-3 px-4">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm transition-colors">
                    查看详情
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {results.length === 0 && (
        <div className="mt-8 text-center text-gray-500">
          暂无测评成绩
        </div>
      )}
    </div>
  );
};

export default AssessmentResults;