import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

interface Exercise {
  id: number;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  templateCode: string;
  testCases: {
    input: any[];
    expectedOutput: any;
  }[];
}

const exercises: Exercise[] = [
  {
    id: 1,
    title: '计算两数之和',
    description: '编写一个函数，接收两个数字参数，返回它们的和。',
    difficulty: 'easy',
    templateCode: 'function add(a, b) {\n  // 请在此处编写代码\n  return 0;\n}',
    testCases: [
      { input: [1, 2], expectedOutput: 3 },
      { input: [5, 7], expectedOutput: 12 },
      { input: [0, 0], expectedOutput: 0 },
      { input: [-1, 1], expectedOutput: 0 }
    ]
  },
  {
    id: 2,
    title: '判断回文字符串',
    description: '编写一个函数，判断一个字符串是否是回文。',
    difficulty: 'medium',
    templateCode: 'function isPalindrome(str) {\n  // 请在此处编写代码\n  return false;\n}',
    testCases: [
      { input: ['level'], expectedOutput: true },
      { input: ['hello'], expectedOutput: false },
      { input: ['radar'], expectedOutput: true },
      { input: [''], expectedOutput: true }
    ]
  },
  {
    id: 3,
    title: '排序算法实现',
    description: '实现一个快速排序算法。',
    difficulty: 'hard',
    templateCode: 'function quickSort(arr) {\n  // 请在此处编写代码\n  return arr;\n}',
    testCases: [
      { input: [[3, 1, 4, 1, 5, 9, 2, 6]], expectedOutput: [1, 1, 2, 3, 4, 5, 6, 9] },
      { input: [[10, 8, 6, 4, 2, 0]], expectedOutput: [0, 2, 4, 6, 8, 10] },
      { input: [[1, 2, 3, 4, 5]], expectedOutput: [1, 2, 3, 4, 5] },
      { input: [[]], expectedOutput: [] }
    ]
  }
];

const ExerciseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [code, setCode] = useState('');
  const [result, setResult] = useState<{ success: boolean; message: string; passed: number; total: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const foundExercise = exercises.find(ex => ex.id === parseInt(id || '1'));
    if (foundExercise) {
      setExercise(foundExercise);
      setCode(foundExercise.templateCode);
    } else {
      navigate('/exercises');
    }
  }, [id, navigate]);

  const runTests = (func: Function, testCases: Exercise['testCases']) => {
    let passed = 0;
    const total = testCases.length;

    for (const testCase of testCases) {
      try {
        const actualOutput = func(...testCase.input);
        if (JSON.stringify(actualOutput) === JSON.stringify(testCase.expectedOutput)) {
          passed++;
        }
      } catch (error) {
        console.error('Test error:', error);
      }
    }

    return { passed, total };
  };

  const handleSubmit = () => {
    if (!exercise) return;

    setIsSubmitting(true);
    setResult(null);

    try {
      // 构建一个安全的执行环境
      const funcString = code;
      const func = new Function(`return ${funcString}`)();

      const { passed, total } = runTests(func, exercise.testCases);

      if (passed === total) {
        setResult({
          success: true,
          message: '恭喜！所有测试用例都通过了！',
          passed,
          total
        });
      } else {
        setResult({
          success: false,
          message: `部分测试用例未通过，通过 ${passed}/${total}`,
          passed,
          total
        });
      }
    } catch (error) {
      setResult({
        success: false,
        message: '代码执行出错，请检查语法',
        passed: 0,
        total: exercise.testCases.length
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!exercise) {
    return <div className="container mx-auto px-4 py-8">加载中...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{exercise.title}</h1>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          exercise.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
          exercise.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {exercise.difficulty === 'easy' ? '简单' :
           exercise.difficulty === 'medium' ? '中等' : '困难'}
        </span>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">题目描述</h2>
        <p className="text-gray-700">{exercise.description}</p>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">编写代码</h2>
        <div className="bg-gray-100 rounded-lg p-4">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-80 p-4 bg-white border border-gray-300 rounded-md font-mono text-sm resize-none"
            placeholder="请在此处编写代码"
          />
        </div>
      </div>

      <div className="mb-6">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-6 rounded transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? '提交中...' : '提交代码'}
        </button>
      </div>

      {result && (
        <div className={`mt-6 p-4 rounded-lg ${
          result.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          <h3 className="font-semibold mb-2">测试结果</h3>
          <p>{result.message}</p>
          <div className="mt-2">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  result.success ? 'bg-green-500' : 'bg-yellow-500'
                }`}
                style={{ width: `${(result.passed / result.total) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm">
              通过 {result.passed} / {result.total} 个测试用例
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExerciseDetail;