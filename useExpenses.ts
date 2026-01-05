/**
 * useExpenses Hook
 * Manages shared expenses with localStorage persistence
 */

import { useState, useEffect } from 'react';

export type ExpenseCategory = 'school' | 'health' | 'activities' | 'food' | 'clothing' | 'other';
export type PaymentStatus = 'pending' | 'paid' | 'partially_paid';

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: ExpenseCategory;
  date: string; // YYYY-MM-DD format
  paidBy: 'father' | 'mother';
  fatherShare: number;
  motherShare: number;
  status: PaymentStatus;
  notes?: string;
  createdAt: number;
}

export interface ExpenseStats {
  totalExpenses: number;
  fatherTotal: number;
  motherTotal: number;
  fatherPaid: number;
  motherPaid: number;
  balance: number; // positive = father owes mother, negative = mother owes father
}

const STORAGE_KEY = 'calendrier-expenses';

const categoryLabels: Record<ExpenseCategory, string> = {
  school: 'Scolarité',
  health: 'Santé',
  activities: 'Activités',
  food: 'Alimentation',
  clothing: 'Vêtements',
  other: 'Autre',
};

const categoryColors: Record<ExpenseCategory, string> = {
  school: 'bg-blue-100 text-blue-900 border-blue-200',
  health: 'bg-red-100 text-red-900 border-red-200',
  activities: 'bg-green-100 text-green-900 border-green-200',
  food: 'bg-yellow-100 text-yellow-900 border-yellow-200',
  clothing: 'bg-purple-100 text-purple-900 border-purple-200',
  other: 'bg-gray-100 text-gray-900 border-gray-200',
};

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load expenses from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setExpenses(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored expenses:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
    }
  }, [expenses, isLoaded]);

  const addExpense = (
    description: string,
    amount: number,
    category: ExpenseCategory,
    date: string,
    paidBy: 'father' | 'mother',
    notes?: string
  ): Expense => {
    const fatherShare = amount / 2;
    const motherShare = amount / 2;

    const newExpense: Expense = {
      id: `expense-${Date.now()}-${Math.random()}`,
      description,
      amount,
      category,
      date,
      paidBy,
      fatherShare,
      motherShare,
      status: 'pending',
      notes,
      createdAt: Date.now(),
    };
    setExpenses([...expenses, newExpense]);
    return newExpense;
  };

  const updateExpense = (id: string, updates: Partial<Omit<Expense, 'id' | 'createdAt'>>) => {
    setExpenses(expenses.map(expense =>
      expense.id === id ? { ...expense, ...updates } : expense
    ));
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(expense => expense.id !== id));
  };

  const markAsPaid = (id: string) => {
    updateExpense(id, { status: 'paid' });
  };

  const markAsPartiallyPaid = (id: string) => {
    updateExpense(id, { status: 'partially_paid' });
  };

  const getStats = (): ExpenseStats => {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
    const fatherTotal = expenses.reduce((sum, e) => sum + e.fatherShare, 0);
    const motherTotal = expenses.reduce((sum, e) => sum + e.motherShare, 0);
    const fatherPaid = expenses
      .filter(e => e.paidBy === 'father' && e.status !== 'pending')
      .reduce((sum, e) => sum + e.amount, 0);
    const motherPaid = expenses
      .filter(e => e.paidBy === 'mother' && e.status !== 'pending')
      .reduce((sum, e) => sum + e.amount, 0);

    // Balance: positive = father owes mother, negative = mother owes father
    const balance = (motherTotal + fatherPaid) - (fatherTotal + motherPaid);

    return {
      totalExpenses,
      fatherTotal,
      motherTotal,
      fatherPaid,
      motherPaid,
      balance,
    };
  };

  const getExpensesByCategory = (category: ExpenseCategory): Expense[] => {
    return expenses.filter(e => e.category === category);
  };

  const getExpensesByMonth = (year: number, month: number): Expense[] => {
    const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
    return expenses.filter(e => e.date.startsWith(monthStr));
  };

  const getExpensesByStatus = (status: PaymentStatus): Expense[] => {
    return expenses.filter(e => e.status === status);
  };

  const clearAllExpenses = () => {
    setExpenses([]);
  };

  return {
    expenses,
    isLoaded,
    addExpense,
    updateExpense,
    deleteExpense,
    markAsPaid,
    markAsPartiallyPaid,
    getStats,
    getExpensesByCategory,
    getExpensesByMonth,
    getExpensesByStatus,
    clearAllExpenses,
    categoryLabels,
    categoryColors,
  };
}
