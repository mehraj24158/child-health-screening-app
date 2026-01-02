import React, { useState, useEffect } from 'react';
import { ChildProfile, Question, ScreeningAnswers } from '../types';
import { getQuestionsForAgeGroup } from '../utils/loadQuestions';

interface QuestionnaireFormProps {
  childProfile: ChildProfile;
  onComplete: (answers: ScreeningAnswers) => void;
}

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({ 
  childProfile, 
  onComplete 
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<ScreeningAnswers>({});
  const [loading, setLoading] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const ageGroupQuestions = await getQuestionsForAgeGroup(childProfile.ageGroup);
        setQuestions(ageGroupQuestions);
        setLoading(false);
      } catch (error) {
        console.error('Error loading questions:', error);
        setLoading(false);
      }
    };

    loadQuestions();
  }, [childProfile.ageGroup]);

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const getRiskLevel = (answer: string, question: Question): string => {
    if (answer === 'green') return 'green';
    if (answer === 'yellow') return 'yellow';
    if (answer === 'orange') return 'orange';
    if (answer === 'red') return 'red';
    return 'unknown';
  };

  const getRiskColor = (level: string): string => {
    switch (level) {
      case 'green': return 'bg-green-100 border-green-300 text-green-800';
      case 'yellow': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'orange': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'red': return 'bg-red-100 border-red-300 text-red-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading questions...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No questions available for this age group.</p>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div>
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-xl font-semibold text-green-700">
            {childProfile.firstName}'s Screening
          </h2>
          <span className="text-sm text-gray-600">
            {currentQuestionIndex + 1} of {questions.length}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-green-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="mb-4">
        <div className="text-xs text-gray-500 mb-1">
          {currentQuestion.category} • {childProfile.ageGroup}
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          {currentQuestion.question}
        </h3>

        <div className="space-y-2">
          {['green', 'yellow', 'orange', 'red'].map((level) => {
            const levelText = currentQuestion[level as keyof Question] as string;
            if (!levelText) return null;

            return (
              <label
                key={level}
                className={`
                  block p-3 border-2 rounded-lg cursor-pointer transition-all
                  ${answers[currentQuestion.question] === level 
                    ? getRiskColor(level) 
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
              >
                <input
                  type="radio"
                  name={currentQuestion.question}
                  value={level}
                  checked={answers[currentQuestion.question] === level}
                  onChange={(e) => handleAnswer(currentQuestion.question, e.target.value)}
                  className="sr-only"
                />
                <div className="flex items-start">
                  <div className={`
                    w-4 h-4 rounded-full border-2 mr-3 mt-0.5 flex-shrink-0
                    ${answers[currentQuestion.question] === level 
                      ? 'border-current' 
                      : 'border-gray-400'
                    }
                  `}>
                    {answers[currentQuestion.question] === level && (
                      <div className="w-2 h-2 rounded-full bg-current m-auto mt-0.5"></div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">{levelText}</p>
                  </div>
                </div>
              </label>
            );
          })}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Previous
        </button>
        
        <button
          onClick={handleNext}
          disabled={!answers[currentQuestion.question]}
          className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {currentQuestionIndex === questions.length - 1 ? 'Complete' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default QuestionnaireForm;
