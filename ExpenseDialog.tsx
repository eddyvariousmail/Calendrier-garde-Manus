/**
 * ExpenseDialog Component
 * Dialog for adding/editing shared expenses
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { type Expense, type ExpenseCategory } from '@/hooks/useExpenses';
import { Trash2 } from 'lucide-react';

interface ExpenseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialExpense?: Expense;
  onSave: (
    description: string,
    amount: number,
    category: ExpenseCategory,
    date: string,
    paidBy: 'father' | 'mother',
    notes?: string
  ) => void;
  onDelete?: (expenseId: string) => void;
}

const categories: Array<{ value: ExpenseCategory; label: string }> = [
  { value: 'school', label: 'Scolarité' },
  { value: 'health', label: 'Santé' },
  { value: 'activities', label: 'Activités' },
  { value: 'food', label: 'Alimentation' },
  { value: 'clothing', label: 'Vêtements' },
  { value: 'other', label: 'Autre' },
];

export default function ExpenseDialog({
  open,
  onOpenChange,
  initialExpense,
  onSave,
  onDelete,
}: ExpenseDialogProps) {
  const [description, setDescription] = useState(initialExpense?.description || '');
  const [amount, setAmount] = useState(initialExpense?.amount.toString() || '');
  const [category, setCategory] = useState<ExpenseCategory>(initialExpense?.category || 'other');
  const [date, setDate] = useState(initialExpense?.date || new Date().toISOString().split('T')[0]);
  const [paidBy, setPaidBy] = useState<'father' | 'mother'>(initialExpense?.paidBy || 'father');
  const [notes, setNotes] = useState(initialExpense?.notes || '');

  const handleSave = () => {
    if (description.trim() && amount) {
      onSave(
        description,
        parseFloat(amount),
        category,
        date,
        paidBy,
        notes || undefined
      );
      setDescription('');
      setAmount('');
      setCategory('other');
      setDate(new Date().toISOString().split('T')[0]);
      setPaidBy('father');
      setNotes('');
      onOpenChange(false);
    }
  };

  const handleDelete = () => {
    if (initialExpense && onDelete) {
      onDelete(initialExpense.id);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {initialExpense ? 'Modifier la dépense' : 'Ajouter une dépense'}
          </DialogTitle>
          <DialogDescription>
            Enregistrez une dépense partagée liée aux enfants
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder="Ex: Frais de scolarité, Visite médicale..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              autoFocus
            />
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Montant (€)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label htmlFor="category">Catégorie</Label>
            <Select value={category} onValueChange={(v) => setCategory(v as ExpenseCategory)}>
              <SelectTrigger id="category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Paid By */}
          <div className="space-y-2">
            <Label htmlFor="paidBy">Payé par</Label>
            <Select value={paidBy} onValueChange={(v) => setPaidBy(v as 'father' | 'mother')}>
              <SelectTrigger id="paidBy">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="father">Père</SelectItem>
                <SelectItem value="mother">Mère</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optionnel)</Label>
            <Textarea
              id="notes"
              placeholder="Détails supplémentaires..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter className="flex justify-between">
          {initialExpense && onDelete && (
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
              disabled={!description.trim() || !amount}
            >
              {initialExpense ? 'Mettre à jour' : 'Ajouter'}
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
