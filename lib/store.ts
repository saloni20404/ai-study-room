'use client'

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react'
import { StudyRoom, ChatMessage, Note, QuizSession } from './types'
import { MOCK_QUIZ_QUESTIONS } from './mock-data'
import { supabase } from './supabase'

interface AppContextType {
  rooms: StudyRoom[]
  addRoom: (name: string, subject: string) => Promise<void>
  deleteRoom: (id: string) => Promise<void>
  chatMessages: Record<string, ChatMessage[]>
  addChatMessage: (roomId: string, message: ChatMessage) => Promise<void>
  notes: Record<string, Note>
  updateNote: (roomId: string, content: string) => Promise<void>
  loadRoomData: (roomId: string) => Promise<void>
  quizSession: QuizSession | null
  startQuiz: (roomId: string, subject?: string) => Promise<void>
  answerQuestion: (optionIndex: number) => void
  nextQuestion: () => void
  endQuiz: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [rooms, setRooms] = useState<StudyRoom[]>([])
  const [chatMessages, setChatMessages] = useState<Record<string, ChatMessage[]>>({})
  const [notes, setNotes] = useState<Record<string, Note>>({})
  const [quizSession, setQuizSession] = useState<QuizSession | null>(null)

  // Load rooms from Supabase on mount
  useEffect(() => {
    async function loadRooms() {
      const { data, error } = await supabase
        .from('rooms')
        .select('*')
        .order('created_at', { ascending: false })
      if (error) { console.error(error); return; }
      setRooms(data.map(r => ({
        id: r.id,
        name: r.name,
        subject: r.subject,
        memberCount: r.member_count,
        members: [],
        createdAt: new Date(r.created_at),
      })))
    }
    loadRooms()
  }, [])

  const addRoom = useCallback(async (name: string, subject: string) => {
    const { data, error } = await supabase
      .from('rooms')
      .insert({ name, subject, member_count: 1 })
      .select()
      .single()
    if (error) { console.error(error); return; }
    setRooms(prev => [{
      id: data.id,
      name: data.name,
      subject: data.subject,
      memberCount: data.member_count,
      members: [],
      createdAt: new Date(data.created_at),
    }, ...prev])
  }, [])

  const deleteRoom = useCallback(async (id: string) => {
    const { error } = await supabase.from('rooms').delete().eq('id', id)
    if (error) { console.error(error); return; }
    setRooms(prev => prev.filter(r => r.id !== id))
  }, [])

  const loadRoomData = useCallback(async (roomId: string) => {
    // Load chat messages
    const { data: msgs } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('room_id', roomId)
      .order('created_at', { ascending: true })
    if (msgs) {
      setChatMessages(prev => ({
        ...prev,
        [roomId]: msgs.map(m => ({
          id: m.id,
          sender: m.sender as 'user' | 'ai',
          content: m.content,
          timestamp: new Date(m.created_at),
        }))
      }))
    }

    // Load notes
    const { data: note } = await supabase
      .from('notes')
      .select('*')
      .eq('room_id', roomId)
      .single()
    if (note) {
      setNotes(prev => ({
        ...prev,
        [roomId]: {
          id: note.id,
          roomId: note.room_id,
          content: note.content,
          updatedAt: new Date(note.updated_at),
        }
      }))
    }
  }, [])

  const addChatMessage = useCallback(async (roomId: string, message: ChatMessage) => {
    const { error } = await supabase.from('chat_messages').insert({
      room_id: roomId,
      sender: message.sender,
      content: message.content,
    })
    if (error) { console.error(error); return; }
    setChatMessages(prev => ({
      ...prev,
      [roomId]: [...(prev[roomId] || []), message],
    }))
  }, [])

  const updateNote = useCallback(async (roomId: string, content: string) => {
    // Upsert note
    const { error } = await supabase.from('notes').upsert({
      room_id: roomId,
      content,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'room_id' })
    if (error) { console.error(error); return; }
    setNotes(prev => ({
      ...prev,
      [roomId]: { id: roomId, roomId, content, updatedAt: new Date() }
    }))
  }, [])

  const startQuiz = useCallback(async (roomId: string, subject?: string) => {
  try {
    const res = await fetch('/api/quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject: subject || 'General Knowledge' }),
    });
    const data = await res.json();
    const questions = data.questions?.length ? data.questions : MOCK_QUIZ_QUESTIONS;
    setQuizSession({
      roomId,
      questions,
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      completed: false,
    });
  } catch (e) {
    console.error(e);
    setQuizSession({
      roomId,
      questions: MOCK_QUIZ_QUESTIONS,
      currentQuestionIndex: 0,
      score: 0,
      answers: [],
      completed: false,
    });
  }
}, [])
  const answerQuestion = useCallback((optionIndex: number) => {
    setQuizSession(prev => {
      if (!prev) return null
      const isCorrect = optionIndex === prev.questions[prev.currentQuestionIndex].correctAnswer
      return { ...prev, answers: [...prev.answers, optionIndex], score: isCorrect ? prev.score + 1 : prev.score }
    })
  }, [])

  const nextQuestion = useCallback(() => {
    setQuizSession(prev => {
      if (!prev) return null
      const nextIndex = prev.currentQuestionIndex + 1
      if (nextIndex >= prev.questions.length) return { ...prev, completed: true }
      return { ...prev, currentQuestionIndex: nextIndex }
    })
  }, [])

  const endQuiz = useCallback(() => setQuizSession(null), [])

  return React.createElement(AppContext.Provider, {
    value: {
      rooms, addRoom, deleteRoom,
      chatMessages, addChatMessage,
      notes, updateNote, loadRoomData,
      quizSession, startQuiz, answerQuestion, nextQuestion, endQuiz,
    }
  }, children)
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useAppContext must be used within AppProvider')
  return context
}
