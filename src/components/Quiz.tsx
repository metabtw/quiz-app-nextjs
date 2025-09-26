'use client';

import { useState, useEffect } from 'react';
import { Question, UserAnswer, QuizState } from '@/types/quiz';
import questionsData from '@/data/questions.json';

const Quiz = () => {
  const [questions] = useState<Question[]>(questionsData.questions);
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    userAnswers: [],
    isCompleted: false,
    showResults: false,
    showReview: false,
  });
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentQuestion = questions[quizState.currentQuestionIndex];
  const isLastQuestion = quizState.currentQuestionIndex === questions.length - 1;

  const handleOptionSelect = (optionIndex: number) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    if (selectedOption === null) return;

    const userAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      selectedAnswer: selectedOption,
      isCorrect: selectedOption === currentQuestion.correctAnswer,
    };

    const updatedAnswers = [...quizState.userAnswers, userAnswer];

    if (isLastQuestion) {
      setQuizState({
        ...quizState,
        userAnswers: updatedAnswers,
        isCompleted: true,
        showResults: true,
      });
    } else {
      setQuizState({
        ...quizState,
        currentQuestionIndex: quizState.currentQuestionIndex + 1,
        userAnswers: updatedAnswers,
      });
      setSelectedOption(null);
    }
  };

  const calculateScore = () => {
    const correctAnswers = quizState.userAnswers.filter(answer => answer.isCorrect).length;
    return {
      score: correctAnswers,
      totalQuestions: questions.length,
      percentage: Math.round((correctAnswers / questions.length) * 100),
    };
  };

  const handleRestart = () => {
    setQuizState({
      currentQuestionIndex: 0,
      userAnswers: [],
      isCompleted: false,
      showResults: false,
      showReview: false,
    });
    setSelectedOption(null);
  };

  const handleShowReview = () => {
    setQuizState({
      ...quizState,
      showReview: true,
      showResults: false,
    });
  };

  const handleBackToResults = () => {
    setQuizState({
      ...quizState,
      showReview: false,
      showResults: true,
    });
  };

  if (quizState.showReview) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
        <div className="mb-6">
          <button
            onClick={handleBackToResults}
            className="mb-4 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            ← Sonuçlara Dön
          </button>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cevap İncelemesi</h2>
        </div>

        <div className="space-y-6">
          {questions.map((question, index) => {
            const userAnswer = quizState.userAnswers.find(answer => answer.questionId === question.id);
            const isCorrect = userAnswer?.isCorrect || false;

            return (
              <div key={question.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {index + 1}. {question.question}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {isCorrect ? 'Doğru' : 'Yanlış'}
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  {question.options.map((option, optionIndex) => {
                    const isUserAnswer = userAnswer?.selectedAnswer === optionIndex;
                    const isCorrectAnswer = optionIndex === question.correctAnswer;

                    return (
                      <div
                        key={optionIndex}
                        className={`p-3 rounded-lg border ${
                          isCorrectAnswer
                            ? 'bg-green-50 border-green-300 text-green-800'
                            : isUserAnswer && !isCorrectAnswer
                            ? 'bg-red-50 border-red-300 text-red-800'
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center">
                          <span className="font-medium mr-2">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          <span>{option}</span>
                          {isCorrectAnswer && (
                            <span className="ml-auto text-green-600">✓</span>
                          )}
                          {isUserAnswer && !isCorrectAnswer && (
                            <span className="ml-auto text-red-600">✗</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-800">
                    <strong>Açıklama:</strong> {question.explanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (quizState.showResults) {
    const result = calculateScore();
    
    return (
      <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Quiz Tamamlandı!</h2>
        
        <div className="mb-8">
          <div className="text-6xl font-bold text-blue-600 mb-2">
            {result.percentage}%
          </div>
          <p className="text-xl text-gray-600">
            {result.score} / {result.totalQuestions} doğru cevap
          </p>
        </div>

        <div className="mb-8">
          <div className={`text-2xl font-semibold mb-2 ${
            result.percentage >= 80 ? 'text-green-600' : 
            result.percentage >= 60 ? 'text-yellow-600' : 'text-red-600'
          }`}>
            {result.percentage >= 80 ? 'Mükemmel!' : 
             result.percentage >= 60 ? 'İyi!' : 'Geliştirilmeli'}
          </div>
          <p className="text-gray-600">
            {result.percentage >= 80 ? 'Harika bir performans sergiledıniz!' : 
             result.percentage >= 60 ? 'İyi bir sonuç, biraz daha çalışarak mükemmel olabilirsiniz.' : 
             'Daha fazla çalışma gerekiyor, tekrar deneyebilirsiniz.'}
          </p>
        </div>

        <div className="flex gap-4 justify-center">
          <button
            onClick={handleShowReview}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Cevapları İncele
          </button>
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Tekrar Başla
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Quiz Uygulaması</h1>
          <span className="text-sm text-gray-600">
            {quizState.currentQuestionIndex + 1} / {questions.length}
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: `${((quizState.currentQuestionIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionSelect(index)}
              className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-200 ${
                selectedOption === index
                  ? 'border-blue-500 bg-blue-50 text-blue-800'
                  : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100 text-black'
              }`}
            >
              <div className="flex items-center">
                <span className="font-medium mr-3 text-black">
                  {String.fromCharCode(65 + index)}.
                </span>
                <span className="text-black">{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="text-sm text-gray-500">
          Bir seçenek işaretleyip devam edin
        </div>
        <button
          onClick={handleNext}
          disabled={selectedOption === null}
          className={`px-6 py-3 rounded-lg font-medium transition-colors ${
            selectedOption !== null
              ? 'bg-blue-600 text-white hover:bg-blue-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isLastQuestion ? 'Testi Bitir' : 'Sonraki'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;