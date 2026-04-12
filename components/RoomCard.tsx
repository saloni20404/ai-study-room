'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/lib/store';
import { StudyRoom } from '@/lib/types';
import { Users, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface RoomCardProps {
  room: StudyRoom;
}

export default function RoomCard({ room }: RoomCardProps) {
  const { deleteRoom } = useAppContext();

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm(`Are you sure you want to delete "${room.name}"?`)) {
      deleteRoom(room.id);
    }
  };

  return (
    <Link href={`/room/${room.id}`}>
      <Card className="group cursor-pointer hover:border-slate-600 transition-colors h-full flex flex-col">
        <div className="p-6 flex-1 flex flex-col gap-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">
                {room.name}
              </h3>
              <Badge variant="secondary" className="mt-2 w-fit">
                {room.subject}
              </Badge>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 flex-1">
            A collaborative study space for {room.subject.toLowerCase()}
          </p>

          {/* Members */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {room.members.slice(0, 3).map((member) => (
                <Avatar key={member.id} className="w-8 h-8 border-2 border-slate-800">
                  <AvatarFallback className="text-xs bg-blue-500/30 text-blue-300">
                    {member.avatar}
                  </AvatarFallback>
                </Avatar>
              ))}
              {room.members.length > 3 && (
                <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-800 flex items-center justify-center text-xs text-slate-200">
                  +{room.members.length - 3}
                </div>
              )}
            </div>
            <span className="text-sm text-slate-400 flex items-center gap-1">
              <Users className="w-4 h-4" />
              {room.memberCount}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-800 flex gap-2">
          <Button className="flex-1" size="sm">
            Join Room
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDelete}
            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </Card>
    </Link>
  );
}
