import { StudyRoom, QuizQuestion } from './types';

export const MOCK_ROOMS: StudyRoom[] = [
  {
    id: '1',
    name: 'Advanced Calculus',
    subject: 'Mathematics',
    memberCount: 5,
    members: [
      { id: 'm1', name: 'Alice', avatar: 'A' },
      { id: 'm2', name: 'Bob', avatar: 'B' },
      { id: 'm3', name: 'Charlie', avatar: 'C' },
    ],
    createdAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    name: 'Quantum Physics Deep Dive',
    subject: 'Physics',
    memberCount: 3,
    members: [
      { id: 'm4', name: 'Diana', avatar: 'D' },
      { id: 'm5', name: 'Eve', avatar: 'E' },
    ],
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    name: 'Ancient Rome',
    subject: 'History',
    memberCount: 8,
    members: [
      { id: 'm6', name: 'Frank', avatar: 'F' },
      { id: 'm7', name: 'Grace', avatar: 'G' },
      { id: 'm8', name: 'Henry', avatar: 'H' },
    ],
    createdAt: new Date('2024-01-05'),
  },
  {
    id: '4',
    name: 'Web Development Fundamentals',
    subject: 'Computer Science',
    memberCount: 12,
    members: [
      { id: 'm9', name: 'Iris', avatar: 'I' },
      { id: 'm10', name: 'Jack', avatar: 'J' },
    ],
    createdAt: new Date('2024-01-01'),
  },
];

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the derivative of x³?',
    options: ['3x²', '3x³', 'x²', '3x'],
    correctAnswer: 0,
  },
  {
    id: 'q2',
    question: 'Which physicist formulated the theory of relativity?',
    options: ['Newton', 'Einstein', 'Bohr', 'Heisenberg'],
    correctAnswer: 1,
  },
  {
    id: 'q3',
    question: 'What is the capital of France?',
    options: ['Berlin', 'London', 'Paris', 'Madrid'],
    correctAnswer: 2,
  },
  {
    id: 'q4',
    question: 'Which empire built the Colosseum?',
    options: ['Greek', 'Roman', 'Byzantine', 'Ottoman'],
    correctAnswer: 1,
  },
  {
    id: 'q5',
    question: 'What does HTML stand for?',
    options: ['Hyper Tool Markup Language', 'Hypertext Markup Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'],
    correctAnswer: 1,
  },
];
