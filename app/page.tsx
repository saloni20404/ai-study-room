'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Users, Brain } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
        <div className="text-2xl font-bold text-white">StudyHub</div>
        <Link href="/login">
          <Button variant="outline" size="sm">
            Sign In
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 py-20">
        <div className="max-w-4xl text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl font-bold text-white leading-tight text-balance">
              Learn Smarter with AI-Powered Study Rooms
            </h1>
            <p className="text-xl text-slate-300 text-balance">
              Collaborate with peers, get instant AI tutoring, and ace your exams with intelligent study sessions
            </p>
          </div>

          <Link href="/login">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 px-6 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-16 text-center">Why StudyHub?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="flex flex-col items-start gap-4 p-6 rounded-lg border border-slate-800 bg-slate-800/40">
              <div className="p-3 rounded-lg bg-blue-500/20">
                <Brain className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">AI Tutoring</h3>
              <p className="text-slate-300">
                Get real-time answers and explanations from our intelligent AI tutor available 24/7
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-start gap-4 p-6 rounded-lg border border-slate-800 bg-slate-800/40">
              <div className="p-3 rounded-lg bg-purple-500/20">
                <Users className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Collaboration</h3>
              <p className="text-slate-300">
                Study together in virtual rooms with classmates and share notes in real-time
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-start gap-4 p-6 rounded-lg border border-slate-800 bg-slate-800/40">
              <div className="p-3 rounded-lg bg-green-500/20">
                <Zap className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-white">Smart Quizzes</h3>
              <p className="text-slate-300">
                Generate and take adaptive quizzes tailored to your study material and progress
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold text-white">Ready to Study Smarter?</h2>
          <p className="text-lg text-slate-300">
            Join thousands of students who are already learning with AI-powered study rooms.
          </p>
          <Link href="/login">
            <Button size="lg" className="gap-2">
              Create Your First Room
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800 text-center text-slate-400">
        <p>&copy; 2024 StudyHub. All rights reserved.</p>
      </footer>
    </main>
  );
}
