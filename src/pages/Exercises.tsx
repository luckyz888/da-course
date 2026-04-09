import React from 'react';
import { Link } from 'react-router-dom';

interface Exercise {
  id: number;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const exercises: Exercise[] = [
  {
    id: 1,
    title: '计算两数之和',
    description: '编写一个函数，接收两个数字参数，返回它们的和。',
    difficulty: 'easy'
  },
  {
    id: 2,
    title: '判断回文字符串',
    description: '编写一个函数，判断一个字符串是否是回文。',
    difficulty: 'medium'
  },
  {
    id: 3,
    title: '排序算法实现',
    description: '实现一个快速排序算法。',
    difficulty: 'hard'
  }
];

const Exercises: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">练习题目</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map(exercise => (
          <div key={exercise.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">{exercise.title}</h2>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                exercise.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                exercise.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {exercise.difficulty === 'easy' ? '简单' :
                 exercise.difficulty === 'medium' ? '中等' : '困难'}
              </span>
            </div>
            <p className="text-gray-600 mb-4">{exercise.description}</p>
            <Link 
              to={`/exercises/${exercise.id}`} 
              className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition duration-200"
            >
              开始练习
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Exercises;