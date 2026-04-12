'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAppContext } from '@/lib/store';
import { ChatMessage as ChatMessageType } from '@/lib/types';
import { Send, Bot } from 'lucide-react';

interface AITutorChatProps {
  roomId: string;
  subject?: string;
}

export default function AITutorChat({ roomId, subject }: AITutorChatProps) {
  const { chatMessages, addChatMessage, loadRoomData } = useAppContext();
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = chatMessages[roomId] || [];

  useEffect(() => {
    loadRoomData(roomId);
  }, [roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      sender: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    await addChatMessage(roomId, userMessage);
    const currentInput = inputValue;
    setInputValue('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: currentInput,
          roomSubject: subject,
          history: messages.slice(-6), // last 6 messages for context
        }),
      });
      const data = await res.json();
      const aiMessage: ChatMessageType = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        content: data.text || 'Sorry, I could not generate a response.',
        timestamp: new Date(),
      };
      await addChatMessage(roomId, aiMessage);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold text-white">AI Tutor</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          {subject ? `Specializing in ${subject}` : 'Ask me anything'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center py-8">
            <div className="text-4xl mb-3">💡</div>
            <p className="text-sm text-slate-400">
              Ask the AI tutor anything about {subject || 'your study material'}
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs px-4 py-2 rounded-lg text-sm leading-relaxed ${
                message.sender === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-slate-700 text-slate-100'
              }`}>
                {message.content}
              </div>
            </div>
          ))
        )}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-700 px-4 py-3 rounded-lg">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-100" />
                <div className="w-2 h-2 rounded-full bg-slate-400 animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-slate-800 space-y-2">
        <div className="flex gap-2">
          <Input
            placeholder="Ask a question..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            disabled={isLoading}
            className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 text-sm"
          />
          <Button onClick={handleSendMessage} disabled={isLoading || !inputValue.trim()} size="sm" className="px-3">
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-slate-500">Press Enter to send</p>
      </div>
    </div>
  );
}
