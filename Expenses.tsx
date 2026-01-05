/**
 * Expenses Page
 * Complete shared expenses management
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import ExpenseDialog from '@/components/ExpenseDialog';
import ExpensesOverview from '@/components/ExpensesOverview';
import ExpensesList from '@/components/ExpensesList';
import { useExpenses, type Expense, type ExpenseCategory } from '@/hooks/useExpenses';
import { toast } from 'sonner';

export default function Expenses() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>();
  
  const {
    expenses,
    isLoaded,
    addExpense,
    updateExpense,
    deleteExpense,
    markAsPaid,
    getStats,
    categoryLabels,
    categoryColors,
  } = useExpenses();

  const stats = getStats();

  const handleAddNew = () => {
    setEditingExpense(undefined);
    setDialogOpen(true);
  };

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setDialogOpen(true);
  };

  const handleSave = (
    description: string,
    amount: number,
    category: ExpenseCategory,
    date: string,
    paidBy: 'father' | 'mother',
    notes?: string
  ) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, {
        description,
        amount,
        category,
        date,
        paidBy,
        notes,
        fatherShare: amount / 2,
        motherShare: amount / 2,
      });
      toast.success('Dépense mise à jour');
    } else {
      addExpense(description, amount, category, date, paidBy, notes);
      toast.success('Dépense ajoutée');
    }
  };

  const handleDelete = (expenseId: string) => {
    deleteExpense(expenseId);
    toast.success('Dépense supprimée');
  };

  const handleStatusChange = (expenseId: string, status: any) => {
    if (status === 'paid') {
      markAsPaid(expenseId);
      toast.success('Dépense marquée comme payée');
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card sticky top-0 z-30 shadow-sm">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Dépenses Partagées
              </h1>
              <p className="text-muted-foreground">
                Gérez et suivez les frais liés aux enfants
              </p>
            </div>
            
            <Button onClick={handleAddNew} className="gap-2">
              <Plus className="w-4 h-4" />
              Ajouter une dépense
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Overview */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Résumé</h2>
          <ExpensesOverview stats={stats} />
        </div>

        {/* Expenses List */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Historique des dépenses</h2>
          <ExpensesList
            expenses={expenses}
            categoryLabels={categoryLabels}
            categoryColors={categoryColors}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>

      {/* Dialog */}
      <ExpenseDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initialExpense={editingExpense}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}
