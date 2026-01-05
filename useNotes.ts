/**
 * useNotes Hook
 * Manages custom notes and events with localStorage persistence
 */

import { useState, useEffect } from 'react';

export interface Note {
  id: string;
  date: string; // YYYY-MM-DD format
  title: string;
  content: string;
  color: 'blue' | 'green' | 'red' | 'yellow' | 'purple';
  createdAt: number;
}

const STORAGE_KEY = 'calendrier-notes';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load notes from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setNotes(JSON.parse(stored));
      } catch (error) {
        console.error('Failed to parse stored notes:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save notes to localStorage whenever they change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }
  }, [notes, isLoaded]);

  const addNote = (date: string, title: string, content: string, color: Note['color'] = 'blue'): Note => {
    const newNote: Note = {
      id: `note-${Date.now()}-${Math.random()}`,
      date,
      title,
      content,
      color,
      createdAt: Date.now(),
    };
    setNotes([...notes, newNote]);
    return newNote;
  };

  const updateNote = (id: string, updates: Partial<Omit<Note, 'id' | 'createdAt'>>) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, ...updates } : note
    ));
  };

  const deleteNote = (id: string) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const getNotesForDate = (date: Date): Note[] => {
    const dateStr = date.toISOString().split('T')[0];
    return notes.filter(note => note.date === dateStr);
  };

  const getNotesForMonth = (year: number, month: number): Note[] => {
    const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
    return notes.filter(note => note.date.startsWith(monthStr));
  };

  const clearAllNotes = () => {
    setNotes([]);
  };

  return {
    notes,
    isLoaded,
    addNote,
    updateNote,
    deleteNote,
    getNotesForDate,
    getNotesForMonth,
    clearAllNotes,
  };
}
