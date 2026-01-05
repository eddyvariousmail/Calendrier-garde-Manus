/**
 * DayNotes Component
 * Display and manage notes for a specific day
 */

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { type Note } from '@/hooks/useNotes';
import { Plus, Edit2, X } from 'lucide-react';
import EventDialog from './EventDialog';

interface DayNotesProps {
  date: Date;
  notes: Note[];
  onAddNote: (title: string, content: string, color: Note['color']) => void;
  onUpdateNote: (noteId: string, title: string, content: string, color: Note['color']) => void;
  onDeleteNote: (noteId: string) => void;
}

const colorClasses: Record<Note['color'], { bg: string; border: string; text: string; icon: string }> = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-900',
    icon: 'text-blue-600',
  },
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-900',
    icon: 'text-green-600',
  },
  red: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-900',
    icon: 'text-red-600',
  },
  yellow: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-900',
    icon: 'text-yellow-600',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-900',
    icon: 'text-purple-600',
  },
};

export default function DayNotes({
  date,
  notes,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: DayNotesProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | undefined>();

  const handleAddNew = () => {
    setEditingNote(undefined);
    setDialogOpen(true);
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setDialogOpen(true);
  };

  const handleSave = (title: string, content: string, color: Note['color']) => {
    if (editingNote) {
      onUpdateNote(editingNote.id, title, content, color);
    } else {
      onAddNote(title, content, color);
    }
  };

  const dateStr = date.toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{dateStr}</h3>
        <Button
          size="sm"
          onClick={handleAddNew}
          className="gap-2"
        >
          <Plus className="w-4 h-4" />
          Ajouter
        </Button>
      </div>

      {notes.length === 0 ? (
        <p className="text-sm text-muted-foreground py-4 text-center">
          Aucun événement pour ce jour
        </p>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => {
            const colors = colorClasses[note.color];
            return (
              <Card
                key={note.id}
                className={`p-4 border-l-4 ${colors.bg} ${colors.border}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-semibold ${colors.text}`}>
                      {note.title}
                    </h4>
                    {note.content && (
                      <p className={`text-sm mt-1 ${colors.text} opacity-75`}>
                        {note.content}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(note)}
                      className="h-8 w-8 p-0"
                    >
                      <Edit2 className={`w-4 h-4 ${colors.icon}`} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteNote(note.id)}
                      className="h-8 w-8 p-0"
                    >
                      <X className={`w-4 h-4 ${colors.icon}`} />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <EventDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        date={date}
        initialNote={editingNote}
        onSave={handleSave}
        onDelete={onDeleteNote}
      />
    </div>
  );
}
