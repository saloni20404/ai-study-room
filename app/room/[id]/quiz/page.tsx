'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/lib/store';
import QuizQuestion from '@/components/QuizQuestion';
import QuizResult from '@/components/QuizResult';

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.id as string;
  const { quizSession, nextQuestion, endQuiz } = useAppContext();

  if (!quizSession || quizSession.roomId !== roomId) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">No active quiz</h1>
          <Link href={`/room/${roomId}`}>
            <Button>Back to Room</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (quizSession.completed) {
    return (
      <QuizResult
        score={quizSession.score}
        totalQuestions={quizSession.questions.length}
        onClose={() => {
          endQuiz();
          router.push(`/room/${roomId}`);
        }}
      />
    );
  }

  const currentQuestion = quizSession.questions[quizSession.currentQuestionIndex];
  const isLastQuestion =
    quizSession.currentQuestionIndex === quizSession.questions.length - 1;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold text-white">Quiz Time!</h1>
            <p className="text-slate-400">Test your knowledge</p>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">
                Question {quizSession.currentQuestionIndex + 1} of{' '}
                {quizSession.questions.length}
              </span>
              <span className="text-slate-400">
                Score: {quizSession.score}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                style={{
                  width: `${
                    ((quizSession.currentQuestionIndex + 1) /
                      quizSession.questions.length) *
                    100
                  }%`,
                }}
              />
            </div>
          </div>

          {/* Question */}
          <QuizQuestion question={currentQuestion} />

          {/* Navigation */}
          <div className="flex gap-4 justify-end">
            <Link href={`/room/${roomId}`}>
              <Button variant="outline">Exit Quiz</Button>
            </Link>
            <Button
              onClick={nextQuestion}
              className="gap-2"
            >
              {isLastQuestion ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
