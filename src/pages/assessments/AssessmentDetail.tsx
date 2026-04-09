import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import assessments, { Question, UserAnswer, AssessmentResult } from '../../data/assessments/assessments';

const AssessmentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const assessment = assessments.find(a => a.id === id);
  
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);

  if (!assessment) {
    return <div className="container mx-auto px-4 py-8">测评不存在</div>;
  }

  const handleAnswerChange = (questionId: string, answer: string | string[]) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = (): number => {
    let score = 0;
    assessment.questions.forEach(question => {
      const userAnswer = answers[question.id];
      if (!userAnswer) return;

      if (question.type === 'multiple-choice' || question.type === 'true-false') {
        if (userAnswer === question.correctAnswer) {
          score += question.points;
        }
      } else if (question.type === 'short-answer') {
        // 简单的文本匹配，实际应用中可能需要更复杂的评分逻辑
        if (typeof userAnswer === 'string' && 
            userAnswer.toLowerCase().includes((question.correctAnswer as string).toLowerCase())) {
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
      userId: 'user123', // 实际应用中应该从用户上下文获取
      score,
      maxScore,
      answers: userAnswers,
      completedAt: new Date().toISOString()
    };

    setResult(assessmentResult);
    setSubmitted(true);

    // 实际应用中，这里应该将结果保存到数据库
    console.log('Assessment result:', assessmentResult);
  };

  const renderQuestion = (question: Question) => {
    const userAnswer = answers[question.id];
    const isCorrect = submitted && 
      userAnswer && 
      ((question.type === 'multiple-choice' || question.type === 'true-false') && userAnswer === question.correctAnswer) ||
      (question.type === 'short-answer' && 
       typeof userAnswer === 'string' && 
       userAnswer.toLowerCase().includes((question.correctAnswer as string).toLowerCase()));

    return (
      <div key={question.id} className="mb-8">
        <h3 className="text-lg font-semibold mb-4">
          {question.text} ({question.points}分)
        </h3>
        
        {question.type === 'multiple-choice' && (
          <div className="space-y-2">
            {question.options?.map((option, index) => (
              <div key={index} className="flex items-center">
                <input
                  type="radio"
                  id={`${question.id}-${index}`}
                  name={question.id}
                  value={option}
                  checked={userAnswer === option}
                  onChange={() => handleAnswerChange(question.id, option)}
                  disabled={submitted}
                  className="mr-2"
                />
                <label 
                  htmlFor={`${question.id}-${index}`} 
                  className={`cursor-pointer ${submitted && option === question.correctAnswer ? 'text-green-600 font-medium' : ''} ${submitted && userAnswer === option && !isCorrect ? 'text-red-600 font-medium' : ''}`}
                >
                  {option}
                </label>
              </div>
            ))}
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
                className="mr-2"
              />
              <label 
                htmlFor={`${question.id}-true`} 
                className={`cursor-pointer ${submitted && 'true' === question.correctAnswer ? 'text-green-600 font-medium' : ''} ${submitted && userAnswer === 'true' && !isCorrect ? 'text-red-600 font-medium' : ''}`}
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
                className="mr-2"
              />
              <label 
                htmlFor={`${question.id}-false`} 
                className={`cursor-pointer ${submitted && 'false' === question.correctAnswer ? 'text-green-600 font-medium' : ''} ${submitted && userAnswer === 'false' && !isCorrect ? 'text-red-600 font-medium' : ''}`}
              >
                错误
              </label>
            </div>
          </div>
        )}

        {question.type === 'short-answer' && (
          <div>
            <textarea
              rows={4}
              value={typeof userAnswer === 'string' ? userAnswer : ''}
              onChange={(e) => handleAnswerChange(question.id, e.target.value)}
              disabled={submitted}
              className={`w-full p-2 border rounded-md ${submitted && isCorrect ? 'border-green-500' : submitted && !isCorrect ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="请输入你的答案..."
            />
            {submitted && (
              <div className="mt-2 text-sm">
                <strong>正确答案:</strong> {question.correctAnswer}
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{assessment.title}</h1>
      <p className="text-gray-600 mb-8">{assessment.description}</p>

      {!submitted ? (
        <form onSubmit={handleSubmit}>
          {assessment.questions.map(renderQuestion)}
          <button 
            type="submit" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-md transition-colors"
          >
            提交答案
          </button>
        </form>
      ) : (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold mb-4">测评结果</h2>
          <div className="mb-6">
            <p className="text-lg">
              你的得分: <span className="font-bold">{result?.score || 0}</span> / {result?.maxScore || 0}
            </p>
            <p className={`mt-2 text-lg font-medium ${(result?.score || 0) >= assessment.passingScore ? 'text-green-600' : 'text-red-600'}`}>
              {(result?.score || 0) >= assessment.passingScore ? '恭喜你通过了测评！' : '很遗憾，你没有通过测评。'}
            </p>
          </div>
          <h3 className="text-xl font-semibold mb-4">答题情况</h3>
          {assessment.questions.map(renderQuestion)}
          <div className="mt-6">
            <button 
              onClick={() => navigate('/assessments')} 
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-md transition-colors mr-4"
            >
              返回测评列表
            </button>
            <button 
              onClick={() => {
                setSubmitted(false);
                setAnswers({});
                setResult(null);
              }} 
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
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