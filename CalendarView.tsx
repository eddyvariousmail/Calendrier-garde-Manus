/**
 * CalendarView Component - Swiss Design
 * Monthly grid view with father (violet) and mother (orange) periods
 */

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { type MonthData, type Period, type Parent } from "@/data/calendar-data";
import { type Note } from "@/hooks/useNotes";
import { Square, Circle, Dot } from "lucide-react";

interface CalendarViewProps {
  monthData: MonthData;
  notes: Note[];
  onDayClick: (date: Date) => void;
}

const DAYS = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

const monthMap: Record<string, number> = {
  'Janvier': 0,
  'Février': 1,
  'Mars': 2,
  'Avril': 3,
  'Mai': 4,
  'Juin': 5,
  'Juillet': 6,
  'Août': 7,
  'Septembre': 8,
  'Octobre': 9,
  'Novembre': 10,
  'Décembre': 11,
};

function getDaysInMonth(year: number, month: number): Date[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days: Date[] = [];
  
  // Add padding days from previous month
  const firstDayOfWeek = firstDay.getDay();
  const paddingDays = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
  
  for (let i = paddingDays; i > 0; i--) {
    const date = new Date(year, month, 1 - i);
    days.push(date);
  }
  
  // Add days of current month
  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }
  
  // Add padding days from next month
  const remainingDays = 7 - (days.length % 7);
  if (remainingDays < 7) {
    for (let i = 1; i <= remainingDays; i++) {
      days.push(new Date(year, month + 1, i));
    }
  }
  
  return days;
}

function findPeriodForDay(date: Date, periods: Period[]): Period | null {
  const dateTime = date.getTime();
  let schoolPeriod: Period | null = null;
  let holidayPeriod: Period | null = null;
  let otherPeriod: Period | null = null;
  
  for (const period of periods) {
    const startTime = period.startDate.getTime();
    const endTime = period.endDate.getTime();
    
    // Check if date falls within period (inclusive)
    if (dateTime >= startTime && dateTime <= endTime) {
      // Collect holidays
      if (period.type === 'holiday') {
        holidayPeriod = period;
      }
      // Prioritize school periods
      if (period.type === 'school') {
        schoolPeriod = period;
      } else if (!otherPeriod) {
        otherPeriod = period;
      }
    }
  }
  
  // Return school period first (most important), then holiday, then other
  return schoolPeriod || holidayPeriod || otherPeriod;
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

function getPeriodColor(period: Period): string {
  if (period.type === 'holiday') {
    return 'bg-cyan-500';
  }
  return period.parent ? getParentColor(period.parent) : 'bg-gray-500';
}

function formatPeriodDetails(period: Period): string {
  if (period.type === 'holiday') {
    return period.holidayName || 'Jour ferie';
  }
  
  const parent = period.parent ? getParentLabel(period.parent) : 'Inconnu';
  const start = period.startDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  const end = period.endDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
  
  let details = `${parent} : ${start}`;
  if (period.startTime) details += ` ${period.startTime}`;
  details += ` → ${end}`;
  if (period.endTime) details += ` ${period.endTime}`;
  
  if (period.vacationName) {
    details += `\n${period.vacationName}`;
  }
  
  if (period.notes) {
    details += `\n${period.notes}`;
  }
  
  return details;
}

function isToday(date: Date): boolean {
  const today = new Date();
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear();
}

export default function CalendarView({ monthData, notes, onDayClick }: CalendarViewProps) {
  // Use the month map to get the correct month index
  const monthIndex = monthMap[monthData.month] ?? 0;
  const days = getDaysInMonth(monthData.year, monthIndex);
  
  const isCurrentMonth = (date: Date) => date.getMonth() === monthIndex;
  
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-4xl font-bold mb-2">
          {monthData.month} {monthData.year}
        </h2>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Square className="w-4 h-4 text-parent-father fill-parent-father" />
            <span>Père</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-parent-mother fill-parent-mother" />
            <span>Mère</span>
          </div>
          <div className="flex items-center gap-2">
            <Dot className="w-4 h-4 text-primary fill-primary" />
            <span>Événements</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-holiday rounded" />
            <span>Jours fériés</span>
          </div>
        </div>
      </div>
      
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-px bg-border rounded-lg overflow-hidden">
        {/* Day headers */}
        {DAYS.map((day) => (
          <div
            key={day}
            className="bg-muted p-3 text-center text-sm font-semibold"
          >
            {day}
          </div>
        ))}
        
        {/* Day cells */}
        {days.map((date, index) => {
          const period = findPeriodForDay(date, monthData.periods);
          const Icon = period && period.parent ? getParentIcon(period.parent) : null;
          const isCurrentMonthDay = isCurrentMonth(date);
          const isTodayDate = isToday(date);
          const dayNotes = notes.filter(n => n.date === date.toISOString().split('T')[0]);
          
          return (
            <Tooltip key={index}>
              <TooltipTrigger asChild>
                <div
                  className={`
                    bg-background p-3 min-h-[80px] relative
                    ${!isCurrentMonthDay ? 'opacity-30' : ''}
                    ${isTodayDate ? 'ring-2 ring-ring ring-inset' : ''}
                    ${period ? getPeriodColor(period) : ''}
                    ${isCurrentMonthDay ? 'hover:shadow-md hover:opacity-90 cursor-pointer transition-all' : ''}
                  `}
                  onClick={() => isCurrentMonthDay && onDayClick(date)}
                >
                  <div className={`text-sm font-medium mb-1 ${period ? 'text-white' : ''}`}>
                    {date.getDate()}
                  </div>
                  
                  {period && Icon && (
                    <div className="absolute bottom-2 right-2">
                      <Icon className="w-4 h-4 text-white fill-white opacity-70" />
                    </div>
                  )}
                  
                  {period && period.type === 'vacation' && (
                    <Badge 
                      variant="secondary" 
                      className="text-[10px] px-1 py-0 h-auto bg-white/20 text-white border-white/30"
                    >
                      Vacances
                    </Badge>
                  )}
                  
                  {dayNotes.length > 0 && (
                    <div className="absolute top-2 right-2 flex gap-0.5">
                      {dayNotes.slice(0, 3).map((note) => (
                        <Dot
                          key={note.id}
                          className={`w-2 h-2 fill-current ${
                            note.color === 'blue' ? 'text-blue-500' :
                            note.color === 'green' ? 'text-green-500' :
                            note.color === 'red' ? 'text-red-500' :
                            note.color === 'yellow' ? 'text-yellow-500' :
                            'text-purple-500'
                          }`}
                        />
                      ))}
                      {dayNotes.length > 3 && (
                        <span className="text-[8px] text-muted-foreground ml-0.5">+{dayNotes.length - 3}</span>
                      )}
                    </div>
                  )}
                </div>
              </TooltipTrigger>
              
              {(period || dayNotes.length > 0) && (
                <TooltipContent className="max-w-xs">
                  <div className="space-y-2">
                    {period && (
                      <div className="whitespace-pre-line">
                        {formatPeriodDetails(period)}
                      </div>
                    )}
                    {dayNotes.length > 0 && (
                      <div>
                        <div className="font-semibold text-sm">Événements:</div>
                        {dayNotes.map(note => (
                          <div key={note.id} className="text-xs">
                            • {note.title}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </TooltipContent>
              )}
            </Tooltip>
          );
        })}
      </div>
    </Card>
  );
}
