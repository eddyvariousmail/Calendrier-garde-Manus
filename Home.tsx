/**
 * Home Page - Swiss Design Calendar
 * Main page with month navigation and calendar/list view toggle
 */

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import CalendarView from "@/components/CalendarView";
import ListView from "@/components/ListView";
import RulesSidebar from "@/components/RulesSidebar";
import DayDetailPanel from "@/components/DayDetailPanel";
import { calendarData } from "@/data/calendar-data";
import { useNotes } from "@/hooks/useNotes";
import { useICalExport } from "@/hooks/useICalExport";
import { Calendar, List, ChevronLeft, ChevronRight, Download, Share2, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { useLocation } from "wouter";

export default function Home() {
  const [, setLocation] = useLocation();
  const [currentMonthIndex, setCurrentMonthIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'calendar' | 'list'>('calendar');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const {
    notes,
    isLoaded,
    addNote,
    updateNote,
    deleteNote,
    getNotesForDate,
  } = useNotes();
  
  const currentMonth = calendarData[currentMonthIndex];
  const selectedDateNotes = selectedDate ? getNotesForDate(selectedDate) : [];
  
  const goToPreviousMonth = () => {
    if (currentMonthIndex > 0) {
      setCurrentMonthIndex(currentMonthIndex - 1);
    }
  };
  
  const goToNextMonth = () => {
    if (currentMonthIndex < calendarData.length - 1) {
      setCurrentMonthIndex(currentMonthIndex + 1);
    }
  };
  
  const goToToday = () => {
    const today = new Date();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();
    
    const index = calendarData.findIndex(
      (month) => {
        const monthDate = new Date(`${month.month} 1, ${month.year}`);
        return monthDate.getMonth() === todayMonth && monthDate.getFullYear() === todayYear;
      }
    );
    
    if (index !== -1) {
      setCurrentMonthIndex(index);
    }
  };
  
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Calendrier de Garde Alternée 2025-2026',
          text: 'Consultez le calendrier de garde alternée',
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error occurred
        console.error('Share failed:', err);
      }
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(window.location.href);
      toast.success('Lien copié dans le presse-papier');
    }
  };
  
  const { downloadICalFile } = useICalExport();
  
  const handleExport = () => {
    downloadICalFile();
    toast.success('Calendrier exporté en iCal', {
      description: 'Vous pouvez maintenant l\'importer dans Google Calendar ou Outlook'
    });
  };
  
  const handleAddNote = (title: string, content: string, color: any) => {
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      addNote(dateStr, title, content, color);
      toast.success('Événement ajouté');
    }
  };
  
  const handleUpdateNote = (noteId: string, title: string, content: string, color: any) => {
    updateNote(noteId, { title, content, color });
    toast.success('Événement mis à jour');
  };
  
  const handleDeleteNote = (noteId: string) => {
    deleteNote(noteId);
    toast.success('Événement supprimé');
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
                Calendrier de Garde Alternée
              </h1>
              <p className="text-muted-foreground">
                Zone Bordeaux • Décembre 2025 - Septembre 2026
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setLocation('/expenses')}
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Dépenses
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Partager
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
              >
                <Download className="w-4 h-4 mr-2" />
                Exporter
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container py-8">
        {/* Controls */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          {/* Month Navigation */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={goToPreviousMonth}
              disabled={currentMonthIndex === 0}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            
            <Button
              variant="outline"
              onClick={goToToday}
              className="min-w-[120px]"
            >
              Aujourd'hui
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={goToNextMonth}
              disabled={currentMonthIndex === calendarData.length - 1}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
            
            <Badge variant="secondary" className="ml-2">
              {currentMonthIndex + 1} / {calendarData.length}
            </Badge>
          </div>
          
          {/* View Toggle */}
          <Tabs value={viewMode} onValueChange={(v) => setViewMode(v as 'calendar' | 'list')}>
            <TabsList>
              <TabsTrigger value="calendar" className="gap-2">
                <Calendar className="w-4 h-4" />
                Calendrier
              </TabsTrigger>
              <TabsTrigger value="list" className="gap-2">
                <List className="w-4 h-4" />
                Liste
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        {/* Calendar/List View */}
        <div className="mb-8">
          {viewMode === 'calendar' ? (
            <CalendarView 
              monthData={currentMonth}
              notes={notes}
              onDayClick={setSelectedDate}
            />
          ) : (
            <ListView monthData={currentMonth} />
          )}
        </div>
        
        {/* Month Quick Navigation */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Navigation rapide</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {calendarData.map((month, index) => (
              <Button
                key={index}
                variant={index === currentMonthIndex ? 'default' : 'outline'}
                onClick={() => setCurrentMonthIndex(index)}
                className="justify-start"
              >
                {month.month} {month.year}
              </Button>
            ))}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t mt-16 py-8 bg-muted/30">
        <div className="container text-center text-sm text-muted-foreground">
          <p>
            Calendrier établi selon la décision de justice • 
            Tous les arrangements peuvent être modifiés par accord entre les parents
          </p>
        </div>
      </footer>
      
      {/* Day Detail Panel */}
      {selectedDate && (
        <>
          <DayDetailPanel
            date={selectedDate}
            monthData={currentMonth}
            notes={selectedDateNotes}
            onClose={() => setSelectedDate(null)}
            onAddNote={handleAddNote}
            onUpdateNote={handleUpdateNote}
            onDeleteNote={handleDeleteNote}
          />
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setSelectedDate(null)}
          />
        </>
      )}
      
      {/* Rules Sidebar */}
      <RulesSidebar />
    </div>
  );
}
