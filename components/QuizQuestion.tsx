'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { useAppContext } from '@/lib/store';
import { QuizQuestion as QuizQuestionType } from '@/lib/types';

interface QuizQuestionProps {
  question: QuizQuestionType;
}

export default function QuizQuestion({ question }: QuizQuestionProps) {
  const { answerQuestion, quizSession } = useAppContext();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentIndex = quizSession?.currentQuestionIndex ?? 0;
  const currentAnswer = quizSession?.answers[currentIndex];
  const isAnswered = currentAnswer !== undefined;

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    answerQuestion(index);
  };

  return (
    <Card className="bg-slate-900 border-slate-800 p-8 space-y-6">
      <h2 className="text-2xl font-semibold text-white">{question.question}</h2>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isSelected = isAnswered && currentAnswer !== undefined
            ? currentAnswer === index
            : selectedOption === index;
          const isCorrect = index === question.correctAnswer;
          const showCorrect = isAnswered && isCorrect;
          const showIncorrect = isAnswered && isSelected && !isCorrect;

          return (
            <button
              key={index}
              onClick={() => handleSelectOption(index)}
              disabled={isAnswered}
              className={`w-full p-4 rounded-lg text-left font-medium transition-all border-2 ${
                showCorrect
                  ? 'bg-green-500/20 border-green-500 text-green-100'
                  : showIncorrect
                  ? 'bg-red-500/20 border-red-500 text-red-100'
                  : isSelected
                  ? 'bg-blue-500/20 border-blue-500 text-blue-100'
                  : 'bg-slate-800 border-slate-700 text-slate-100 hover:border-slate-600'
              } ${isAnswered && !showCorrect && !isSelected ? 'opacity-50 cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  showCorrect ? 'border-green-500 bg-green-500'
                  : showIncorrect ? 'border-red-500 bg-red-500'
                  : isSelected ? 'border-blue-500 bg-blue-500'
                  : 'border-slate-600'
                }`}>
                  {(showCorrect || showIncorrect || isSelected) && (
                    <span className="text-white text-xs">
                      {showCorrect ? '✓' : showIncorrect ? '✗' : '●'}
                    </span>
                  )}
                </div>
                {option}
              </div>
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className={`p-4 rounded-lg ${
          currentAnswer === question.correctAnswer
            ? 'bg-green-500/20 text-green-100'
            : 'bg-red-500/20 text-red-100'
        }`}>
          {currentAnswer === question.correctAnswer ? (
            <p className="font-medium">✓ Correct!</p>
          ) : (
            <p className="font-medium">
              ✗ Incorrect. The correct answer is: {question.options[question.correctAnswer]}
            </p>
          )}
        </div>
      )}
    </Card>
  );
}
