/**
 * ListView Component - Swiss Design
 * Alternative list view showing all periods chronologically
 */

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type MonthData, type Period, type Parent } from "@/data/calendar-data";
import { Square, Circle, Calendar, Clock } from "lucide-react";

interface ListViewProps {
  monthData: MonthData;
}

function getParentLabel(parent: Parent): string {
  return parent === 'father' ? 'Père' : 'Mère';
}

function getParentIcon(parent: Parent) {
  return parent === 'father' ? Square : Circle;
}

function getParentColor(parent: Parent): string {
  return parent === 'father' ? 'border-parent-father' : 'border-parent-mother';
}

function getParentBgColor(parent: Parent): string {
  return parent === 'father' ? 'bg-parent-father' : 'bg-parent-mother';
}

function formatDate(date: Date): string {
  return date.toLocaleDateString('fr-FR', { 
    weekday: 'short',
    day: 'numeric', 
    month: 'short',
    year: 'numeric'
  });
}

function formatTime(time?: string): string {
  if (!time) return '';
  return time;
}

function getTypeLabel(type: Period['type']): string {
  switch (type) {
    case 'vacation':
      return 'Vacances';
    case 'school':
      return 'Période scolaire';
    case 'weekend':
      return 'Week-end';
    case 'holiday':
      return 'Jour férié';
  }
}

function getTypeColor(type: Period['type']): string {
  switch (type) {
    case 'vacation':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'school':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'weekend':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'holiday':
      return 'bg-cyan-100 text-cyan-800 border-cyan-200';
  }
}

export default function ListView({ monthData }: ListViewProps) {
  // Sort periods by start date
  const sortedPeriods = [...monthData.periods].sort(
    (a, b) => a.startDate.getTime() - b.startDate.getTime()
  );
  
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-4xl font-bold mb-2">
          {monthData.month} {monthData.year}
        </h2>
        <p className="text-muted-foreground">
          {sortedPeriods.length} période{sortedPeriods.length > 1 ? 's' : ''} de garde
        </p>
      </div>
      
      <div className="space-y-3">
        {sortedPeriods.map((period) => {
          const Icon = period.parent ? getParentIcon(period.parent) : null;
          
          return (
            <Card
              key={period.id}
              className={`p-4 border-l-4 ${period.parent ? getParentColor(period.parent) : 'border-holiday'} hover:shadow-md transition-shadow`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-3">
                    {period.parent && Icon && (
                      <div className={`p-2 rounded ${getParentBgColor(period.parent)}`}>
                        <Icon className="w-5 h-5 text-white fill-white" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-lg">
                        {period.parent ? getParentLabel(period.parent) : period.holidayName || 'Jour férié'}
                      </h3>
                      {period.vacationName && (
                        <p className="text-sm text-muted-foreground">
                          {period.vacationName}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  {/* Dates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 mt-0.5 text-muted-foreground" />
                      <div className="text-sm">
                        <div className="font-medium">Début</div>
                        <div className="text-muted-foreground">
                          {formatDate(period.startDate)}
                          {period.startTime && (
                            <span className="ml-1">({formatTime(period.startTime)})</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <Calendar className="w-4 h-4 mt-0.5 text-muted-foreground" />
                      <div className="text-sm">
                        <div className="font-medium">Fin</div>
                        <div className="text-muted-foreground">
                          {formatDate(period.endDate)}
                          {period.endTime && (
                            <span className="ml-1">({formatTime(period.endTime)})</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Notes */}
                  {period.notes && (
                    <div className="flex items-start gap-2 mt-3 p-2 bg-muted rounded text-sm">
                      <Clock className="w-4 h-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                      <p className="text-muted-foreground">{period.notes}</p>
                    </div>
                  )}
                </div>
                
                {/* Type badge */}
                <Badge 
                  variant="outline" 
                  className={`${getTypeColor(period.type)} whitespace-nowrap`}
                >
                  {getTypeLabel(period.type)}
                </Badge>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
