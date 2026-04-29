import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import assessments, { Question, UserAnswer, AssessmentResult } from '../../data/assessments/assessments';

const AssessmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const assessment = assessments.find(a => a.id === id);
  
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isTimerRunning && !submitted) {
      timer = setInterval(() => {
        setCurrentTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, submitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!assessment) {
    return <div className="container mx-auto px-4 py-8">测评不存在</div>;
  }

  const handleAnswerChange = (questionId: string, answer: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleMultiChoiceChange = (questionId: string, option: string, checked: boolean) => {
    setAnswers(prev => {
      const currentAnswers = (prev[questionId] as string[]) || [];
      if (checked) {
        return { ...prev, [questionId]: [...currentAnswers, option] };
      } else {
        return { ...prev, [questionId]: currentAnswers.filter(a => a !== option) };
      }
    });
  };

  const calculateScore = (): number => {
    let score = 0;
    assessment.questions.forEach(question => {
      const userAnswer = answers[question.id];
      if (!userAnswer) return;

      if (question.type === 'single-choice' || question.type === 'true-false') {
        if (userAnswer === question.correctAnswer) {
          score += question.points;
        }
      } else if (question.type === 'multiple-choice') {
        const userAnswers = Array.isArray(userAnswer) ? userAnswer.sort() : [];
        const correctAnswers = Array.isArray(question.correctAnswer) ? question.correctAnswer.sort() : [];
        if (JSON.stringify(userAnswers) === JSON.stringify(correctAnswers)) {
          score += question.points;
        }
      }
    });
    return score;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const score = calculateScore();
    const maxScore = assessment.questions.reduce((sum, q) => sum + q.points, 0);
    
    const userAnswers: UserAnswer[] = Object.entries(answers).map(([questionId, answer]) => ({
      questionId,
      answer
    }));

    const assessmentResult: AssessmentResult = {
      id: Date.now().toString(),
      assessmentId: assessment.id,
      userId: 'user123',
      score,
      maxScore,
      answers: userAnswers,
      completedAt: new Date().toISOString()
    };

    setResult(assessmentResult);
    setSubmitted(true);
    setIsTimerRunning(false);
  };

  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'single-choice': return '单选题';
      case 'multiple-choice': return '多选题';
      case 'true-false': return '判断题';
      default: return '';
    }
  };

  const getQuestionTypeColor = (type: string) => {
    switch (type) {
      case 'single-choice': return 'bg-blue-100 text-blue-700';
      case 'multiple-choice': return 'bg-purple-100 text-purple-700';
      case 'true-false': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const isAnswerCorrect = (question: Question): boolean => {
    const userAnswer = answers[question.id];
    if (!userAnswer) return false;

    if (question.type === 'single-choice' || question.type === 'true-false') {
      return userAnswer === question.correctAnswer;
    } else if (question.type === 'multiple-choice') {
      const userAnswers = Array.isArray(userAnswer) ? userAnswer.sort() : [];
      const correctAnswers = Array.isArray(question.correctAnswer) ? question.correctAnswer.sort() : [];
      return JSON.stringify(userAnswers) === JSON.stringify(correctAnswers);
    }
    return false;
  };

  const renderQuestion = (question: Question, index: number) => {
    const userAnswer = answers[question.id];
    const isCorrect = submitted && isAnswerCorrect(question);

    return (
      <div key={question.id} className={`mb-6 p-6 bg-white rounded-lg shadow-sm border ${submitted ? (isCorrect ? 'border-green-300' : 'border-red-300') : 'border-gray-200'}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-lg font-bold text-gray-700">第{index + 1}题</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getQuestionTypeColor(question.type)}`}>
                {getQuestionTypeLabel(question.type)}
              </span>
              <span className="text-sm text-gray-500">{question.points}分</span>
            </div>
            <h3 className="text-base font-medium text-gray-800">{question.text}</h3>
          </div>
        </div>
        
        {question.type === 'single-choice' && question.options && (
          <div className="space-y-2">
            {question.options.map((option, optIndex) => (
              <div key={optIndex} className="flex items-center">
                <input
                  type="radio"
                  id={`${question.id}-${optIndex}`}
                  name={question.id}
                  value={option}
                  checked={userAnswer === option}
                  onChange={() => handleAnswerChange(question.id, option)}
                  disabled={submitted}
                  className="mr-3 w-4 h-4"
                />
                <label 
                  htmlFor={`${question.id}-${optIndex}`} 
                  className={`cursor-pointer flex-1 py-2 px-3 rounded ${
                    submitted && option === question.correctAnswer 
                      ? 'text-green-600 font-medium bg-green-50' 
                      : submitted && userAnswer === option && !isCorrect 
                        ? 'text-red-600 font-medium bg-red-50' 
                        : 'hover:bg-gray-50'
                  }`}
                >
                  {option}
                </label>
              </div>
            ))}
          </div>
        )}

        {question.type === 'multiple-choice' && question.options && (
          <div className="space-y-2">
            <p className="text-sm text-gray-500 mb-3">（多选题，请选择所有正确答案）</p>
            {question.options.map((option, optIndex) => {
              const isChecked = Array.isArray(userAnswer) && userAnswer.includes(option);
              const isCorrectOption = Array.isArray(question.correctAnswer) && question.correctAnswer.includes(option);
              
              return (
                <div key={optIndex} className="flex items-center">
                  <input
                    type="checkbox"
                    id={`${question.id}-${optIndex}`}
                    name={question.id}
                    value={option}
                    checked={isChecked}
                    onChange={(e) => handleMultiChoiceChange(question.id, option, e.target.checked)}
                    disabled={submitted}
                    className="mr-3 w-4 h-4"
                  />
                  <label 
                    htmlFor={`${question.id}-${optIndex}`} 
                    className={`cursor-pointer flex-1 py-2 px-3 rounded ${
                      submitted && isCorrectOption 
                        ? 'text-green-600 font-medium bg-green-50' 
                        : submitted && isChecked && !isCorrectOption 
                          ? 'text-red-600 font-medium bg-red-50' 
                          : 'hover:bg-gray-50'
                    }`}
                  >
                    {option}
                  </label>
                </div>
              );
            })}
          </div>
        )}

        {question.type === 'true-false' && (
          <div className="space-y-2">
            <div className="flex items-center">
              <input
                type="radio"
                id={`${question.id}-true`}
                name={question.id}
                value="true"
                checked={userAnswer === 'true'}
                onChange={() => handleAnswerChange(question.id, 'true')}
                disabled={submitted}
                className="mr-3 w-4 h-4"
              />
              <label 
                htmlFor={`${question.id}-true`} 
                className={`cursor-pointer flex-1 py-2 px-3 rounded ${
                  submitted && 'true' === question.correctAnswer 
                    ? 'text-green-600 font-medium bg-green-50' 
                    : submitted && userAnswer === 'true' && !isCorrect 
                      ? 'text-red-600 font-medium bg-red-50' 
                      : 'hover:bg-gray-50'
                }`}
              >
                正确
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                id={`${question.id}-false`}
                name={question.id}
                value="false"
                checked={userAnswer === 'false'}
                onChange={() => handleAnswerChange(question.id, 'false')}
                disabled={submitted}
                className="mr-3 w-4 h-4"
              />
              <label 
                htmlFor={`${question.id}-false`} 
                className={`cursor-pointer flex-1 py-2 px-3 rounded ${
                  submitted && 'false' === question.correctAnswer 
                    ? 'text-green-600 font-medium bg-green-50' 
                    : submitted && userAnswer === 'false' && !isCorrect 
                      ? 'text-red-600 font-medium bg-red-50' 
                      : 'hover:bg-gray-50'
                }`}
              >
                错误
              </label>
            </div>
          </div>
        )}

        {submitted && question.type === 'multiple-choice' && (
          <div className="mt-4 p-3 bg-gray-50 rounded text-sm">
            <strong>正确答案：</strong>
            <span className="text-green-600 ml-2">
              {Array.isArray(question.correctAnswer) ? question.correctAnswer.join('、') : question.correctAnswer}
            </span>
          </div>
        )}
      </div>
    );
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = assessment.questions.length;

  const singleChoiceQuestions = assessment.questions.filter(q => q.type === 'single-choice');
  const multipleChoiceQuestions = assessment.questions.filter(q => q.type === 'multiple-choice');
  const trueFalseQuestions = assessment.questions.filter(q => q.type === 'true-false');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{assessment.title}</h1>
            <p className="text-gray-600">{assessment.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-blue-600">{formatTime(currentTime)}</div>
            <div className="text-sm text-gray-500">用时</div>
          </div>
        </div>
        
        <div className="flex gap-6 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <span>单选题 {singleChoiceQuestions.length}题</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-purple-500"></span>
            <span>多选题 {multipleChoiceQuestions.length}题</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500"></span>
            <span>判断题 {trueFalseQuestions.length}题</span>
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-gray-600">已答：</span>
            <span className="font-bold text-blue-600">{answeredCount}</span>
            <span className="text-gray-600">/ {totalQuestions}</span>
          </div>
        </div>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
              一、单选题（共{singleChoiceQuestions.length}题，每题2分）
            </h2>
            {singleChoiceQuestions.map((q, idx) => renderQuestion(q, idx))}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
              二、多选题（共{multipleChoiceQuestions.length}题，每题3分）
            </h2>
            {multipleChoiceQuestions.map((q, idx) => renderQuestion(q, singleChoiceQuestions.length + idx))}
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
              三、判断题（共{trueFalseQuestions.length}题，每题2分）
            </h2>
            {trueFalseQuestions.map((q, idx) => renderQuestion(q, singleChoiceQuestions.length + multipleChoiceQuestions.length + idx))}
          </div>

          <div className="sticky bottom-4 bg-white rounded-lg shadow-lg p-4 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              <span>已答 <strong className="text-blue-600">{answeredCount}</strong> 题，</span>
              <span>未答 <strong className="text-orange-600">{totalQuestions - answeredCount}</strong> 题</span>
            </div>
            <button 
              type="submit" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg transition-colors font-medium"
            >
              提交答案
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-center mb-8">
            <div className="text-6xl font-bold mb-4">
              <span className={result && result.score >= assessment.passingScore ? 'text-green-600' : 'text-red-600'}>
                {result?.score || 0}
              </span>
              <span className="text-2xl text-gray-400"> / {result?.maxScore || 0}</span>
            </div>
            <p className={`text-xl font-medium ${result && result.score >= assessment.passingScore ? 'text-green-600' : 'text-red-600'}`}>
              {result && result.score >= assessment.passingScore ? '🎉 恭喜你通过了测评！' : '😢 很遗憾，你没有通过测评。'}
            </p>
            <p className="text-gray-500 mt-2">及格分数：{assessment.passingScore}分</p>
            <p className="text-gray-500">用时：{formatTime(currentTime)}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{singleChoiceQuestions.length}</div>
              <div className="text-sm text-gray-600">单选题</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{multipleChoiceQuestions.length}</div>
              <div className="text-sm text-gray-600">多选题</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{trueFalseQuestions.length}</div>
              <div className="text-sm text-gray-600">判断题</div>
            </div>
          </div>

          <h3 className="text-xl font-semibold mb-4">答题详情</h3>
          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-3 h-3 rounded-full bg-blue-500 mr-2"></span>
              一、单选题
            </h4>
            {singleChoiceQuestions.map((q, idx) => renderQuestion(q, idx))}
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-3 h-3 rounded-full bg-purple-500 mr-2"></span>
              二、多选题
            </h4>
            {multipleChoiceQuestions.map((q, idx) => renderQuestion(q, singleChoiceQuestions.length + idx))}
          </div>

          <div className="mb-6">
            <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-3 h-3 rounded-full bg-green-500 mr-2"></span>
              三、判断题
            </h4>
            {trueFalseQuestions.map((q, idx) => renderQuestion(q, singleChoiceQuestions.length + multipleChoiceQuestions.length + idx))}
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => navigate('/assessments')} 
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white px-4 py-3 rounded-lg transition-colors font-medium"
            >
              返回测评列表
            </button>
            <button 
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
                setResult(null);
                setCurrentTime(0);
                setIsTimerRunning(true);
              }} 
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg transition-colors font-medium"
            >
              重新测评
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessmentDetail;
