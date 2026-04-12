'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/lib/store';
import AITutorChat from '@/components/AITutorChat';
import NotesEditor from '@/components/NotesEditor';
import RoomHeader from '@/components/RoomHeader';

export default function RoomPage() {
  const params = useParams();
  const router = useRouter();
  const roomId = params.id as string;
  const { rooms, startQuiz } = useAppContext();

  const room = rooms.find((r) => r.id === roomId);

  if (!room) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Room not found</h1>
          <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </div>
      </div>
    );
  }

const handleGenerateQuiz = async () => {
  await startQuiz(roomId, room.subject);
  router.push(`/room/${roomId}/quiz`);
};
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Room Header */}
      <RoomHeader room={room} onGenerateQuiz={handleGenerateQuiz} />

      {/* Main Split Layout */}
      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Panel - AI Chat */}
        <div className="w-80 border-r border-slate-800 bg-slate-900/50">
          <AITutorChat roomId={roomId} subject={room.subject} />
        </div>

        {/* Right Panel - Notes */}
        <div className="flex-1">
          <NotesEditor roomId={roomId} />
        </div>
      </div>
    </div>
  );
}
