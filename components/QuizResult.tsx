'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle, RotateCcw } from 'lucide-react';

interface QuizResultProps {
  score: number;
  totalQuestions: number;
  onClose: () => void;
}

export default function QuizResult({
  score,
  totalQuestions,
  onClose,
}: QuizResultProps) {
  const percentage = (score / totalQuestions) * 100;
  const grade = percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : 'D';
  const message =
    percentage >= 80
      ? 'Excellent work!'
      : percentage >= 70
        ? 'Good job!'
        : percentage >= 60
          ? 'Keep practicing!'
          : 'Study harder and try again!';

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center p-4">
      <Card className="bg-slate-900 border-slate-800 p-12 space-y-8 max-w-md w-full text-center">
        {/* Checkmark Icon */}
        <div className="flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-400" />
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-white">Quiz Complete!</h1>
          <p className="text-slate-400">{message}</p>
        </div>

        {/* Score */}
        <div className="space-y-4">
          <div className="text-center space-y-1">
            <div className="text-6xl font-bold text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
              {score}/{totalQuestions}
            </div>
            <div className="text-2xl font-semibold text-slate-300">
              {percentage.toFixed(0)}%
            </div>
          </div>

          {/* Grade Badge */}
          <div className="flex justify-center">
            <div className="px-6 py-2 rounded-full bg-blue-500/20 border border-blue-500 text-blue-100 font-semibold text-lg">
              Grade: {grade}
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-slate-800/50 rounded-lg p-4 space-y-2 text-sm">
          <div className="flex justify-between text-slate-300">
            <span>Correct Answers:</span>
            <span className="text-green-400 font-semibold">{score}</span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Incorrect Answers:</span>
            <span className="text-red-400 font-semibold">
              {totalQuestions - score}
            </span>
          </div>
          <div className="flex justify-between text-slate-300">
            <span>Accuracy:</span>
            <span className="text-blue-400 font-semibold">
              {percentage.toFixed(1)}%
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          <Button onClick={onClose} className="gap-2">
            <RotateCcw className="w-4 h-4" />
            Back to Room
          </Button>
        </div>
      </Card>
    </div>
  );
}
