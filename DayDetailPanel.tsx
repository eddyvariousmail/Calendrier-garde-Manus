/**
 * DayDetailPanel Component
 * Detailed view of a specific day with custody info and notes
 */

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { X, Square, Circle } from 'lucide-react';
import { type MonthData, type Period, type Parent } from '@/data/calendar-data';
import { type Note } from '@/hooks/useNotes';
import DayNotes from './DayNotes';

interface DayDetailPanelProps {
  date: Date;
  monthData: MonthData;
  notes: Note[];
  onClose: () => void;
  onAddNote: (title: string, content: string, color: Note['color']) => void;
  onUpdateNote: (noteId: string, title: string, content: string, color: Note['color']) => void;
  onDeleteNote: (noteId: string) => void;
}

function getParentLabel(parent: Parent): string {
  return parent === 'father' ? 'Père' : 'Mère';
}

function getParentIcon(parent: Parent) {
  return parent === 'father' ? Square : Circle;
}

function getParentColor(parent: Parent): string {
  return parent === 'father' ? 'bg-parent-father' : 'bg-parent-mother';
}

function findPeriodForDay(date: Date, periods: Period[]): Period | null {
  const dateTime = date.getTime();
  
  for (const period of periods) {
    const startTime = period.startDate.getTime();
    const endTime = period.endDate.getTime();
    
    if (dateTime >= startTime && dateTime <= endTime) {
      return period;
    }
  }
  
  return null;
}

export default function DayDetailPanel({
  date,
  monthData,
  notes,
  onClose,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: DayDetailPanelProps) {
  const period = findPeriodForDay(date, monthData.periods);
  const Icon = period ? (period.parent === 'father' ? Square : Circle) : null;
  
  const dateStr = date.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  
  return (
    <div
      className={`
        fixed top-0 right-0 h-full w-full md:w-96 bg-background border-l shadow-2xl z-50
        transform transition-transform duration-300 ease-in-out
        translate-x-0
      `}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <div>
            <h2 className="text-2xl font-bold">{dateStr}</h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {/* Custody Info */}
            {period && (
              <Card className={`p-4 ${period.type === 'holiday' ? 'bg-cyan-500' : period.parent ? getParentColor(period.parent) : 'bg-gray-500'}`}>
                <div className="flex items-start gap-3">
                  {Icon && (
                    <div className="p-2 bg-white/20 rounded">
                      <Icon className="w-6 h-6 text-white fill-white" />
                    </div>
                  )}
                  <div className="text-white">
                    <h3 className="font-semibold text-lg">
                      {period.type === 'holiday' ? period.holidayName || 'Jour ferie' : `Garde du ${period.parent ? getParentLabel(period.parent) : ''}`}
                    </h3>
                    {period.vacationName && (
                      <p className="text-sm opacity-90 mt-1">
                        {period.vacationName}
                      </p>
                    )}
                    {period.type === 'school' && (
                      <p className="text-sm opacity-90 mt-1">
                        Période scolaire
                      </p>
                    )}
                    {period.type === 'weekend' && (
                      <p className="text-sm opacity-90 mt-1">
                        Week-end
                      </p>
                    )}
                    {(period.startTime || period.endTime) && (
                      <p className="text-sm opacity-90 mt-2">
                        {period.startTime && `Début: ${period.startTime}`}
                        {period.startTime && period.endTime && ' • '}
                        {period.endTime && `Fin: ${period.endTime}`}
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            )}
            
            {!period && (
              <Card className="p-4 bg-muted">
                <p className="text-sm text-muted-foreground">
                  Aucune période de garde assignée pour ce jour
                </p>
              </Card>
            )}
            
            {/* Notes Section */}
            <div className="border-t pt-6">
              <DayNotes
                date={date}
                notes={notes}
                onAddNote={onAddNote}
                onUpdateNote={onUpdateNote}
                onDeleteNote={onDeleteNote}
              />
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
