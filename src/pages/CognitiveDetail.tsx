import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Lightbulb, BarChart3, CheckCircle } from 'lucide-react';
import { getThinkingModelById, controversies, quizQuestions } from '../data/cognitiveModule';
import { markModelCompleted, markControversyCompleted, recordQuizAnswer, getQuizProgress } from '../services/storage';

export default function CognitiveDetail() {
  const { modelId } = useParams<{ modelId: string }>();
  const navigate = useNavigate();
  const model = getThinkingModelById(modelId || '');

  const [activeTab, setActiveTab] = useState<'model' | 'controversy' | 'quiz'>('model');
  const [selectedControversy, setSelectedControversy] = useState(0);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizProgress, setQuizProgress] = useState(getQuizProgress(quizQuestions[quizIndex]?.id || ''));

  const currentQuiz = quizQuestions[quizIndex];

  const handleAnswer = () => {
    if (selectedAnswer === null) return;
    const isCorrect = selectedAnswer === currentQuiz.correctAnswer;
    recordQuizAnswer(currentQuiz.id, isCorrect);
    setShowResult(true);
    setQuizProgress(getQuizProgress(currentQuiz.id));
  };

  const handleNextQuiz = () => {
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(quizIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setQuizProgress(getQuizProgress(quizQuestions[quizIndex + 1]?.id || ''));
    }
  };

  const handleMarkCompleted = () => {
    if (model) {
      markModelCompleted(model.id);
    }
  };

  if (!model && activeTab === 'model') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">内容不存在</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/training')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">第一天：认知模块</h1>
            {model && <p className="text-gray-500">{model.title}</p>}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-100">
            <button
              onClick={() => setActiveTab('model')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'model' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <BookOpen className="w-4 h-4" />
                思维模型
              </span>
            </button>
            <button
              onClick={() => setActiveTab('controversy')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'controversy' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <BarChart3 className="w-4 h-4" />
                行业争议
              </span>
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'quiz' 
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50' 
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Lightbulb className="w-4 h-4" />
                辨析题
              </span>
            </button>
          </div>

          {activeTab === 'model' && model && (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">{model.title}</h2>
                <button
                  onClick={handleMarkCompleted}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  标记已学习
                </button>
              </div>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed mb-6">{model.description}</p>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">核心原则</h3>
                <ul className="space-y-2 mb-6">
                  {model.principles.map((principle, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <span className="text-gray-700">{principle}</span>
                    </li>
                  ))}
                </ul>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">应用场景</h3>
                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                  <pre className="whitespace-pre-wrap text-gray-700 text-sm font-sans">{model.application}</pre>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-800 mb-3">实战案例</h3>
                <div className="bg-gray-50 rounded-xl p-4">
                  <pre className="whitespace-pre-wrap text-gray-700 text-sm font-sans">{model.example}</pre>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'controversy' && (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">行业争议话题</h2>
              </div>
              
              <div className="flex gap-4 mb-6">
                {controversies.map((controversy, index) => (
                  <button
                    key={controversy.id}
                    onClick={() => setSelectedControversy(index)}
                    className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                      selectedControversy === index
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {controversy.topic.split(' vs ')[0]}
                  </button>
                ))}
              </div>

              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {controversies[selectedControversy].topic}
                  </h3>
                  <p className="text-gray-600">{controversies[selectedControversy].description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-xl p-6">
                    <h4 className="font-semibold text-green-800 mb-3">支持方观点</h4>
                    <ul className="space-y-2">
                      {controversies[selectedControversy].arguments.pro.map((arg, index) => (
                        <li key={index} className="flex items-start gap-2 text-green-700">
                          <span className="w-5 h-5 bg-green-200 rounded-full flex items-center justify-center text-xs mt-0.5">✓</span>
                          {arg}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-red-50 rounded-xl p-6">
                    <h4 className="font-semibold text-red-800 mb-3">反对方观点</h4>
                    <ul className="space-y-2">
                      {controversies[selectedControversy].arguments.con.map((arg, index) => (
                        <li key={index} className="flex items-start gap-2 text-red-700">
                          <span className="w-5 h-5 bg-red-200 rounded-full flex items-center justify-center text-xs mt-0.5">✗</span>
                          {arg}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h4 className="font-semibold text-blue-800 mb-3">总结与建议</h4>
                  <p className="text-blue-700">{controversies[selectedControversy].conclusion}</p>
                </div>

                <button
                  onClick={() => markControversyCompleted(controversies[selectedControversy].id)}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-medium transition-colors"
                >
                  <CheckCircle className="w-4 h-4" />
                  标记已学习
                </button>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">辨析题</h2>
                <span className="text-gray-500">
                  {quizIndex + 1} / {quizQuestions.length}
                </span>
              </div>

              {currentQuiz && (
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6">
                    <p className="text-lg font-medium text-gray-800">{currentQuiz.question}</p>
                  </div>

                  <div className="space-y-3">
                    {currentQuiz.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => !showResult && setSelectedAnswer(index)}
                        disabled={showResult}
                        className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all ${
                          showResult
                            ? index === currentQuiz.correctAnswer
                              ? 'border-green-500 bg-green-50'
                              : index === selectedAnswer
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200 bg-white'
                            : selectedAnswer === index
                              ? 'border-blue-500 bg-blue-50'
                              : 'border-gray-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                        <span className={showResult && index === currentQuiz.correctAnswer ? 'text-green-700' : showResult && index === selectedAnswer && index !== currentQuiz.correctAnswer ? 'text-red-700' : 'text-gray-700'}>
                          {option}
                        </span>
                        {showResult && index === currentQuiz.correctAnswer && (
                          <CheckCircle className="w-5 h-5 text-green-600 float-right" />
                        )}
                      </button>
                    ))}
                  </div>

                  {!showResult ? (
                    <button
                      onClick={handleAnswer}
                      disabled={selectedAnswer === null}
                      className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-gray-400 text-white rounded-xl font-medium transition-colors"
                    >
                      提交答案
                    </button>
                  ) : (
                    <div className="space-y-4">
                      <div className={`p-4 rounded-xl ${selectedAnswer === currentQuiz.correctAnswer ? 'bg-green-100' : 'bg-red-100'}`}>
                        <p className={`font-medium ${selectedAnswer === currentQuiz.correctAnswer ? 'text-green-800' : 'text-red-800'}`}>
                          {selectedAnswer === currentQuiz.correctAnswer ? '🎉 回答正确！' : '😅 回答错误'}
                        </p>
                        {selectedAnswer !== currentQuiz.correctAnswer && (
                          <p className="text-gray-600 mt-2">{currentQuiz.explanation}</p>
                        )}
                      </div>
                      
                      {quizIndex < quizQuestions.length - 1 ? (
                        <button
                          onClick={handleNextQuiz}
                          className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-medium transition-colors"
                        >
                          下一题
                        </button>
                      ) : (
                        <div className="text-center py-4">
                          <p className="text-gray-600">已完成所有题目！</p>
                        </div>
                      )}
                    </div>
                  )}

                  {!showResult && currentQuiz.hint && (
                    <div className="bg-yellow-50 rounded-xl p-4">
                      <p className="text-yellow-800">💡 提示：{currentQuiz.hint}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}