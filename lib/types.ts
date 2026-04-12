export interface StudyRoom {
  id: string;
  name: string;
  subject: string;
  memberCount: number;
  members: Member[];
  createdAt: Date;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

export interface Note {
  id: string;
  roomId: string;
  content: string;
  updatedAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface QuizSession {
  roomId: string;
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  score: number;
  answers: number[];
  completed: boolean;
}
