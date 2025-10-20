import React, { useState } from 'react';
import { ChevronDown, CheckCircle, Lightbulb, BookOpenText } from 'lucide-react';
import type { Rule, SubmittedQuizzes } from '../types';
import Quiz from './Quiz';

interface LessonCardProps {
    rule: Rule;
    sectionColor: string;
    submittedQuizzes: SubmittedQuizzes;
    onQuizSubmit: (quizId: number, isCorrect: boolean) => void;
}

const LessonCard: React.FC<LessonCardProps> = ({ rule, sectionColor, submittedQuizzes, onQuizSubmit }) => {
  const [isOpen, setIsOpen] = useState(false);

  const allQuizzesCorrect = rule.quizzes.every(q => submittedQuizzes[q.id]?.isCorrect);

  return (
    <div className={`mt-4 rounded-xl shadow-lg overflow-hidden border-2 ${sectionColor.replace('bg-', 'border-')}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex justify-between items-center p-4 transition duration-300 ${sectionColor} ${sectionColor.replace('100', '200')} hover:shadow-md`}
      >
        <div className="flex items-center text-xl font-extrabold">
          {allQuizzesCorrect && <CheckCircle className="w-6 h-6 ml-3 text-green-700" />}
          {rule.title}
        </div>
        <ChevronDown className={`w-6 h-6 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`} />
      </button>

      {isOpen && (
        <div className="p-4 bg-white text-gray-800 border-t border-gray-200">
          <div className="mb-4 p-3 rounded-lg bg-yellow-50 border border-yellow-300">
            <h5 className="font-bold flex items-center text-lg text-yellow-800 mb-1">
              <Lightbulb className="w-5 h-5 ml-2" /> الشرح المبسّط
            </h5>
            <p className="text-gray-700 leading-relaxed">{rule.explanation}</p>
          </div>

          <div className="mb-4 p-3 rounded-lg bg-green-50 border border-green-300">
             <h5 className="font-bold flex items-center text-lg text-green-800 mb-1">
              <BookOpenText className="w-5 h-5 ml-2" /> أمثلة تطبيقية
            </h5>
            <p className="text-gray-700 leading-relaxed font-mono bg-green-100 p-2 rounded-md inline-block max-w-full text-left break-words">
              {rule.example}
            </p>
          </div>

          <div className="space-y-4 pt-4 border-t border-dashed">
            <h5 className="font-bold text-xl text-indigo-700">اختبار تفاعلي ({rule.quizzes.length} أسئلة)</h5>
            {rule.quizzes.map((quiz, index) => (
                    <Quiz 
                        key={quiz.id} 
                        quiz={quiz} 
                        onComplete={onQuizSubmit} 
                        quizIndex={index + 1}
                        submittedQuizzes={submittedQuizzes} 
                    />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonCard;