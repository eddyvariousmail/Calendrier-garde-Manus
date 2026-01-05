/**
 * ExpensesList Component
 * Display list of expenses with filtering and actions
 */

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { type Expense, type ExpenseCategory, type PaymentStatus } from '@/hooks/useExpenses';
import { Edit2, Trash2, CheckCircle2, Circle } from 'lucide-react';

interface ExpensesListProps {
  expenses: Expense[];
  categoryLabels: Record<ExpenseCategory, string>;
  categoryColors: Record<ExpenseCategory, string>;
  onEdit: (expense: Expense) => void;
  onDelete: (expenseId: string) => void;
  onStatusChange: (expenseId: string, status: PaymentStatus) => void;
}

const statusLabels: Record<PaymentStatus, string> = {
  pending: 'En attente',
  paid: 'Payé',
  partially_paid: 'Partiellement payé',
};

const statusColors: Record<PaymentStatus, string> = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  paid: 'bg-green-100 text-green-800 border-green-200',
  partially_paid: 'bg-blue-100 text-blue-800 border-blue-200',
};

export default function ExpensesList({
  expenses,
  categoryLabels,
  categoryColors,
  onEdit,
  onDelete,
  onStatusChange,
}: ExpensesListProps) {
  const [filterCategory, setFilterCategory] = useState<ExpenseCategory | 'all'>('all');
  const [filterStatus, setFilterStatus] = useState<PaymentStatus | 'all'>('all');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  // Filter expenses
  let filtered = expenses.filter((e) => {
    if (filterCategory !== 'all' && e.category !== filterCategory) return false;
    if (filterStatus !== 'all' && e.status !== filterStatus) return false;
    return true;
  });

  // Sort expenses
  filtered = filtered.sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return b.amount - a.amount;
    }
  });

  const categories: Array<{ value: ExpenseCategory; label: string }> = [
    { value: 'school', label: 'Scolarité' },
    { value: 'health', label: 'Santé' },
    { value: 'activities', label: 'Activités' },
    { value: 'food', label: 'Alimentation' },
    { value: 'clothing', label: 'Vêtements' },
    { value: 'other', label: 'Autre' },
  ];

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3">
        <Select value={filterCategory} onValueChange={(v) => setFilterCategory(v as any)}>
          <SelectTrigger className="md:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les catégories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterStatus} onValueChange={(v) => setFilterStatus(v as any)}>
          <SelectTrigger className="md:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous les statuts</SelectItem>
            <SelectItem value="pending">En attente</SelectItem>
            <SelectItem value="paid">Payé</SelectItem>
            <SelectItem value="partially_paid">Partiellement payé</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={(v) => setSortBy(v as any)}>
          <SelectTrigger className="md:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="date">Trier par date</SelectItem>
            <SelectItem value="amount">Trier par montant</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Expenses List */}
      {filtered.length === 0 ? (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Aucune dépense trouvée</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((expense) => (
            <Card key={expense.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-semibold text-lg">{expense.description}</h4>
                    <Badge variant="outline" className={categoryColors[expense.category]}>
                      {categoryLabels[expense.category]}
                    </Badge>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
                    <div>
                      <p className="text-muted-foreground">Date</p>
                      <p className="font-medium">{formatDate(expense.date)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Montant</p>
                      <p className="font-medium">{formatCurrency(expense.amount)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Payé par</p>
                      <p className="font-medium">
                        {expense.paidBy === 'father' ? 'Père' : 'Mère'}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Chacun paie</p>
                      <p className="font-medium">{formatCurrency(expense.fatherShare)}</p>
                    </div>
                  </div>

                  {/* Notes */}
                  {expense.notes && (
                    <p className="text-sm text-muted-foreground mb-3">{expense.notes}</p>
                  )}

                  {/* Status */}
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={statusColors[expense.status]}>
                      {statusLabels[expense.status]}
                    </Badge>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2 flex-shrink-0">
                  {expense.status !== 'paid' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onStatusChange(expense.id, 'paid')}
                      title="Marquer comme payé"
                    >
                      <CheckCircle2 className="w-4 h-4 text-green-600" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(expense)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(expense.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
