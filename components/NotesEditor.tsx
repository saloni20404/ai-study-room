'use client';

import { useState, useCallback, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/lib/store';
import { Save } from 'lucide-react';

interface NotesEditorProps {
  roomId: string;
}

export default function NotesEditor({ roomId }: NotesEditorProps) {
  const { notes, updateNote, loadRoomData } = useAppContext();
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load notes on mount
  useEffect(() => {
    loadRoomData(roomId);
  }, [roomId]);

  // Update content when notes load from Supabase
  useEffect(() => {
    if (notes[roomId]?.content) {
      setContent(notes[roomId].content);
    }
  }, [notes[roomId]]);

  const handleSave = useCallback(async () => {
    setIsSaving(true);
    await updateNote(roomId, content);
    setLastSaved(new Date());
    setIsSaving(false);
  }, [content, roomId, updateNote]);

  // Auto-save every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (content) handleSave();
    }, 30000);
    return () => clearInterval(interval);
  }, [content, handleSave]);

  return (
    <div className="flex flex-col h-full bg-slate-950">
      <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Study Notes</h2>
          {lastSaved && (
            <p className="text-xs text-slate-400 mt-1">
              Last saved {lastSaved.toLocaleTimeString()}
            </p>
          )}
        </div>
        <Button onClick={handleSave} disabled={isSaving} className="gap-2">
          <Save className="w-4 h-4" />
          {isSaving ? 'Saving...' : 'Save'}
        </Button>
      </div>

      <div className="flex-1 p-6 overflow-hidden flex flex-col">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start writing your notes... Use this space to jot down key concepts, formulas, and important points from your study session."
          className="flex-1 w-full bg-slate-900 text-white placeholder:text-slate-500 border border-slate-800 rounded-lg p-4 resize-none focus:outline-none focus:border-blue-500 text-sm leading-relaxed"
        />
      </div>

      <div className="px-6 py-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <div>
          <span>{content.length} characters</span>
          <span className="mx-2">•</span>
          <span>{content.split('\n').length} lines</span>
          <span className="mx-2">•</span>
          <span>{content.split(/\s+/).filter(w => w).length} words</span>
        </div>
        <span>{lastSaved ? '✓ Saved' : 'Unsaved'}</span>
      </div>
    </div>
  );
}
