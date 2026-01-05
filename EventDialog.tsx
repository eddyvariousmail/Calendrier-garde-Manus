/**
 * EventDialog Component
 * Dialog for adding/editing notes and events
 */

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { type Note } from '@/hooks/useNotes';
import { Trash2 } from 'lucide-react';

interface EventDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  date: Date;
  initialNote?: Note;
  onSave: (title: string, content: string, color: Note['color']) => void;
  onDelete?: (noteId: string) => void;
}

const colors: Array<{ value: Note['color']; label: string; className: string }> = [
  { value: 'blue', label: 'Bleu', className: 'bg-blue-100 border-blue-300' },
  { value: 'green', label: 'Vert', className: 'bg-green-100 border-green-300' },
  { value: 'red', label: 'Rouge', className: 'bg-red-100 border-red-300' },
  { value: 'yellow', label: 'Jaune', className: 'bg-yellow-100 border-yellow-300' },
  { value: 'purple', label: 'Violet', className: 'bg-purple-100 border-purple-300' },
];

export default function EventDialog({
  open,
  onOpenChange,
  date,
  initialNote,
  onSave,
  onDelete,
}: EventDialogProps) {
  const [title, setTitle] = useState(initialNote?.title || '');
  const [content, setContent] = useState(initialNote?.content || '');
  const [color, setColor] = useState<Note['color']>(initialNote?.color || 'blue');

  const handleSave = () => {
    if (title.trim()) {
      onSave(title, content, color);
      setTitle('');
      setContent('');
      setColor('blue');
      onOpenChange(false);
    }
  };

  const handleDelete = () => {
    if (initialNote && onDelete) {
      onDelete(initialNote.id);
      onOpenChange(false);
    }
  };

  const dateStr = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {initialNote ? 'Modifier l\'événement' : 'Ajouter un événement'}
          </DialogTitle>
          <DialogDescription>
            {dateStr}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Titre</Label>
            <Input
              id="title"
              placeholder="Ex: Rendez-vous médecin, Anniversaire..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          {/* Content */}
          <div className="space-y-2">
            <Label htmlFor="content">Notes (optionnel)</Label>
            <Textarea
              id="content"
              placeholder="Détails supplémentaires..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
            />
          </div>

          {/* Color Selector */}
          <div className="space-y-2">
            <Label>Couleur</Label>
            <div className="flex gap-2">
              {colors.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setColor(c.value)}
                  className={`
                    w-8 h-8 rounded border-2 transition-all
                    ${c.className}
                    ${color === c.value ? 'ring-2 ring-offset-2 ring-primary' : ''}
                  `}
                  title={c.label}
                />
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="flex justify-between">
          {initialNote && onDelete && (
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          )}
          <div className="flex gap-2 ml-auto">
            <Button
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Annuler
            </Button>
            <Button
              onClick={handleSave}
              disabled={!title.trim()}
            >
              {initialNote ? 'Mettre à jour' : 'Ajouter'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
