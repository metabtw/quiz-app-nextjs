export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  userAnswers: UserAnswer[];
}

export interface QuizState {
  currentQuestionIndex: number;
  userAnswers: UserAnswer[];
  isCompleted: boolean;
  showResults: boolean;
  showReview: boolean;
}