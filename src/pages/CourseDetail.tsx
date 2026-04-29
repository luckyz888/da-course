import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { courses, Course } from '../data/courses';
import Editor from '@monaco-editor/react';

const CourseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [selectedChapterId, setSelectedChapterId] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [executionResult, setExecutionResult] = useState<string>('');
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  const course: Course | undefined = courses.find(course => course.id === id);

  if (!course) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">课程不存在</h1>
        <Link to="/courses" className="text-blue-600 hover:underline">返回课程列表</Link>
      </div>
    );
  }

  // 如果没有选择章节，默认选择第一个章节
  useEffect(() => {
    if (course.chapters.length > 0 && !selectedChapterId) {
      setSelectedChapterId(course.chapters[0].id);
    }
  }, [course.chapters, selectedChapterId]);

  // 当选择章节变化时，初始化代码编辑器内容
  useEffect(() => {
    const selectedChapter = course.chapters.find(chapter => chapter.id === selectedChapterId);
    if (selectedChapter?.codeExercise) {
      setCode(selectedChapter.codeExercise.initialCode);
      setExecutionResult('');
    }
  }, [selectedChapterId, course.chapters]);

  // 加载学习进度
  useEffect(() => {
    const savedProgress = localStorage.getItem(`course_${id}_progress`);
    if (savedProgress) {
      setProgress(JSON.parse(savedProgress));
    }
  }, [id]);

  // 保存学习进度
  const saveProgress = (chapterId: string) => {
    const newProgress = { ...progress, [chapterId]: true };
    setProgress(newProgress);
    localStorage.setItem(`course_${id}_progress`, JSON.stringify(newProgress));
  };

  // 执行代码
  const executeCode = async () => {
    setIsExecuting(true);
    setExecutionResult('');

    try {
      // 模拟代码执行，实际项目中应该使用安全的沙箱环境
      // 这里简单地返回代码内容作为执行结果
      await new Promise(resolve => setTimeout(resolve, 1000)); // 模拟执行延迟
      setExecutionResult(`代码执行结果:\n${code}`);
    } catch (error) {
      setExecutionResult(`执行错误:\n${error}`);
    } finally {
      setIsExecuting(false);
    }
  };

  // 查看答案
  const showSolution = () => {
    const selectedChapter = course.chapters.find(chapter => chapter.id === selectedChapterId);
    if (selectedChapter?.codeExercise) {
      setCode(selectedChapter.codeExercise.solutionCode);
    }
  };

  const selectedChapter = course.chapters.find(chapter => chapter.id === selectedChapterId);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img 
              src={course.coverImage} 
              alt={course.title} 
              className="w-full h-64 md:h-full object-cover"
            />
          </div>
          <div className="md:w-2/3 p-6">
            <div className="flex justify-between items-start mb-4">
              <h1 className="text-2xl font-bold text-gray-800">{course.title}</h1>
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                {course.level === 'beginner' ? '初级' : course.level === 'intermediate' ? '中级' : '高级'}
              </span>
            </div>
            <p className="text-gray-600 mb-6">{course.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="flex flex-col items-center">
                <span className="text-gray-500 text-sm">讲师</span>
                <span className="font-medium">{course.instructor}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-gray-500 text-sm">时长</span>
                <span className="font-medium">{course.duration}</span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-gray-500 text-sm">评分</span>
                <div className="flex items-center">
                  <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="ml-1">{course.rating}</span>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-gray-500 text-sm">已报名</span>
                <span className="font-medium">{course.enrolled} 人</span>
              </div>
            </div>
            
            {/* 知识点展示 */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">课程知识点</h3>
              <div className="flex flex-wrap gap-2">
                {course.knowledgePoints.map((point, index) => (
                  <span 
                    key={index}
                    className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium border border-blue-100"
                  >
                    {point}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex space-x-4">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                立即报名
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                加入收藏
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-4 sticky top-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">课程章节</h2>
            <ul className="space-y-2">
              {course.chapters.map(chapter => (
                <li key={chapter.id}>
                  <button
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${selectedChapterId === chapter.id ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                    onClick={() => {
                      setSelectedChapterId(chapter.id);
                      saveProgress(chapter.id);
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        {progress[chapter.id] && (
                          <svg className="h-4 w-4 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                        <span className="font-medium">{chapter.title}</span>
                      </div>
                      <span className="text-sm text-gray-500">{chapter.duration}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="md:col-span-3">
          <div className="bg-white rounded-lg shadow-md p-6">
            {selectedChapter && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{selectedChapter.title}</h2>
                <div className="prose max-w-none">
                  <p className="text-gray-700 mb-4">{selectedChapter.content}</p>
                  <div className="bg-gray-100 p-4 rounded-lg mt-6">
                    <h3 className="font-semibold text-gray-800 mb-2">章节要点</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      <li>了解章节的核心概念</li>
                      <li>掌握相关技术和工具</li>
                      <li>通过实践巩固所学知识</li>
                    </ul>
                  </div>
                </div>

                {/* 代码练习部分 */}
                {selectedChapter.codeExercise && (
                  <div className="mt-8">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">代码练习</h3>
                    <div className="bg-gray-50 p-4 rounded-lg mb-4">
                      <p className="text-gray-700 mb-2">{selectedChapter.codeExercise.instructions}</p>
                    </div>
                    
                    {/* 代码编辑器 */}
                    <div className="mb-4">
                      <Editor
                        height="400px"
                        language="typescript"
                        value={code}
                        onChange={(value) => value && setCode(value)}
                        options={{
                          minimap: { enabled: true },
                          scrollBeyondLastLine: false,
                          lineNumbers: 'on',
                          theme: 'vs-light'
                        }}
                      />
                    </div>
                    
                    {/* 操作按钮 */}
                    <div className="flex space-x-4 mb-4">
                      <button
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        onClick={executeCode}
                        disabled={isExecuting}
                      >
                        {isExecuting ? '执行中...' : '执行代码'}
                      </button>
                      <button
                        className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors font-medium"
                        onClick={showSolution}
                      >
                        查看答案
                      </button>
                    </div>
                    
                    {/* 执行结果 */}
                    {executionResult && (
                      <div className="mt-4">
                        <h4 className="font-semibold text-gray-800 mb-2">执行结果</h4>
                        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-auto max-h-40">
                          <pre className="whitespace-pre-wrap">{executionResult}</pre>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
