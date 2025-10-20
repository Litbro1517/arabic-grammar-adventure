import React, { useState, useEffect } from 'react';
import { GraduationCap, CheckCircle, XCircle } from 'lucide-react';
import type { Quiz, SubmittedQuizzes } from '../types';
import { QuizType } from '../types';

interface QuizProps {
    quiz: Quiz;
    onComplete: (quizId: number, isCorrect: boolean) => void;
    quizIndex: number;
    submittedQuizzes: SubmittedQuizzes;
}

interface AnswerButtonProps {
    option: string;
    index: number;
    quizAnswer: string;
    isDisabled: boolean;
    feedback: { submittedAnswer: string } | null;
    onClick: (option: string) => void;
}

const AnswerButton: React.FC<AnswerButtonProps> = ({ option, index, quizAnswer, isDisabled, feedback, onClick }) => {
    const isCorrectOption = option === quizAnswer;
    const isSubmittedOption = feedback?.submittedAnswer === option;
    
    let buttonClass = 'bg-white hover:bg-indigo-100 border border-indigo-300 text-gray-800';
    if (isDisabled) {
        if (isCorrectOption) {
            buttonClass = 'bg-green-300 text-green-900 border-green-500 shadow-md';
        } else if (isSubmittedOption) {
            buttonClass = 'bg-red-300 text-red-900 border-red-500 shadow-md';
        } else {
            buttonClass = 'bg-gray-200 text-gray-700 cursor-not-allowed border-gray-300';
        }
    }

    return (
        <button
            key={index}
            onClick={() => onClick(option)}
            disabled={isDisabled}
            className={`w-full text-right py-2 px-4 rounded-lg transition duration-200 text-lg font-medium ${buttonClass}`}
        >
            {option}
        </button>
    );
};


const QuizComponent: React.FC<QuizProps> = ({ quiz, onComplete, quizIndex, submittedQuizzes }) => {
  const isAnsweredGlobally = submittedQuizzes[quiz.id]?.isAnswered || false;
  const isCorrectGlobally = submittedQuizzes[quiz.id]?.isCorrect;

  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; message_ar: string; submittedAnswer: string; } | null>(null);

  useEffect(() => {
    if (isAnsweredGlobally && !feedback) {
        setFeedback({
             isCorrect: isCorrectGlobally,
             message_ar: quiz.feedback_ar,
             submittedAnswer: quiz.type === QuizType.Input ? 'تم الرد' : '', 
        });
    }
  }, [isAnsweredGlobally, isCorrectGlobally, feedback, quiz]);

  const submitAnswer = (finalAnswer: string, isCorrect: boolean) => {
      setFeedback({
          isCorrect,
          message_ar: quiz.feedback_ar,
          submittedAnswer: finalAnswer
      });

      if (onComplete) {
          onComplete(quiz.id, isCorrect);
      }
  };

  const handleOptionSelect = (selectedOption: string) => {
      if(feedback || isAnsweredGlobally) return;

      const isCorrect = selectedOption === quiz.answer_ar;
      submitAnswer(selectedOption, isCorrect);
  };

  const handleInputSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault(); 
      if(feedback || isAnsweredGlobally) return;
      
      const finalAnswer = answer.trim();
      
      const isCorrect = finalAnswer.toLowerCase() === quiz.answer_ar.toLowerCase();
      
      submitAnswer(finalAnswer, isCorrect);
  };

  const isDisabled = !!feedback || isAnsweredGlobally;
  
  return (
    <div className='mt-4 p-4 rounded-xl shadow-md bg-indigo-50 border border-indigo-200'>
      <h4 className="text-xl font-extrabold flex items-center mb-3 text-indigo-700">
        <GraduationCap className="w-6 h-6 ml-2" />
        سؤال اختباري رقم ({quizIndex})
      </h4>
      <p className="mb-4 text-gray-800 text-lg font-bold border-b pb-2 border-dashed">{quiz.question_ar}</p>

      {(quiz.type === QuizType.MCQ || quiz.type === QuizType.TrueFalse) && (
        <div className="space-y-2">
          {quiz.options_ar.map((option, index) => (
            <AnswerButton 
              key={index} 
              option={option} 
              index={index} 
              quizAnswer={quiz.answer_ar}
              isDisabled={isDisabled}
              feedback={feedback}
              onClick={handleOptionSelect}
            />
          ))}
        </div>
      )}

      {quiz.type === QuizType.Input && (
        <form onSubmit={handleInputSubmit} className="flex flex-col sm:flex-row gap-2 mt-4">
          <input
            type="text"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            disabled={isDisabled}
            placeholder={quiz.placeholder}
            className={`flex-grow p-3 border rounded-lg text-right text-lg focus:ring-2 focus:ring-indigo-500 ${
              feedback ? (feedback.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'border-gray-300'
            }`}
          />
          <button
            type="submit"
            disabled={!answer.trim() || isDisabled}
            className="py-3 px-6 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200 disabled:opacity-50 font-bold shadow-md"
          >
            تأكيد الإجابة
          </button>
        </form>
      )}

      {feedback && (
        <div className={`mt-4 p-4 rounded-xl flex flex-col items-start gap-2 ${
          feedback.isCorrect ? 'bg-green-100 text-green-800 border-green-400' : 'bg-red-100 text-red-800 border-red-400'
        }`}>
          <div className='flex items-center gap-2 font-bold text-xl mb-1'>
            {feedback.isCorrect ? <CheckCircle className="w-6 h-6 flex-shrink-0 text-green-700" /> : <XCircle className="w-6 h-6 flex-shrink-0 text-red-700" />}
            {feedback.isCorrect ? 'إجابة موفقة! ⭐ +10 نقاط' : 'للأسف، إجابة غير صحيحة.'}
          </div>
          
          <div className='text-right w-full border-t pt-2 border-dashed border-gray-300'>
             <p className="font-semibold text-lg text-gray-700">{quiz.feedback_ar}</p>
             {!feedback.isCorrect && (
                <p className='mt-2 font-bold text-base text-red-700'>الإجابة الصحيحة هي: {quiz.answer_ar}</p>
             )}
          </div>

        </div>
      )}
    </div>
  );
};

export default QuizComponent;