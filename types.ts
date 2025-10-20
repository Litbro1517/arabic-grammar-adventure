import type { LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

export type IconType = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;

export enum QuizType {
  MCQ = 'mcq',
  TrueFalse = 'true_false',
  Input = 'input',
}

export interface Quiz {
  id: number;
  type: QuizType;
  question_ar: string;
  options_ar: string[];
  answer_ar: string;
  feedback_ar: string;
  placeholder?: string;
  topic?: string;
}

export interface Rule {
  id: string;
  title: string;
  explanation: string;
  example: string;
  quizzes: Quiz[];
}

export interface Lesson {
  id: string;
  title: string;
  icon: IconType;
  color: string;
  rules: Rule[];
}

export interface LevelRank {
  min: number;
  max: number;
  title: string;
  badge: string;
}

export interface SubmittedQuizzes {
  [quizId: number]: {
    isCorrect: boolean;
    isAnswered: boolean;
  };
}