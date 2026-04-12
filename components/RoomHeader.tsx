'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { StudyRoom } from '@/lib/types';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, Zap } from 'lucide-react';

interface RoomHeaderProps {
  room: StudyRoom;
  onGenerateQuiz: () => void;
}

export default function RoomHeader({ room, onGenerateQuiz }: RoomHeaderProps) {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6">
      <div className="flex items-center gap-6">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-xl font-semibold text-white">{room.name}</h1>
          <p className="text-sm text-slate-400">{room.subject}</p>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Member Avatars */}
        <div className="flex -space-x-2">
          {room.members.slice(0, 4).map((member) => (
            <Avatar key={member.id} className="w-10 h-10 border-2 border-slate-800">
              <AvatarFallback className="bg-blue-500/30 text-blue-300 text-sm">
                {member.avatar}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>

        {/* Generate Quiz Button */}
        <Button onClick={onGenerateQuiz} className="gap-2">
          <Zap className="w-4 h-4" />
          Generate Quiz
        </Button>
      </div>
    </header>
  );
}
