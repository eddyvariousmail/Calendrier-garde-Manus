import { calendarData, Period } from '@/data/calendar-data';

interface ICalEvent {
  uid: string;
  dtstart: string;
  dtend: string;
  summary: string;
  description: string;
  location?: string;
}

export const useICalExport = () => {
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}${month}${day}`;
  };

  const formatDateTime = (date: Date, time?: string): string => {
    const dateStr = formatDate(date);
    if (time === '19h') {
      return `${dateStr}T190000`;
    }
    // Par défaut, matin = 08:00, soir = 18:00
    return `${dateStr}T080000`;
  };

  const getEndDateTime = (period: Period): string => {
    const endDate = new Date(period.endDate);
    
    if (period.endTime === '19h') {
      return formatDateTime(endDate, '19h');
    }
    
    // Si c'est "matin", on ajoute un jour et on met 08:00
    if (period.endTime === 'matin') {
      endDate.setDate(endDate.getDate() + 1);
      return formatDateTime(endDate, 'matin');
    }
    
    // Par défaut
    endDate.setDate(endDate.getDate() + 1);
    return formatDateTime(endDate);
  };

  const generateICalEvents = (): ICalEvent[] => {
    const events: ICalEvent[] = [];

    calendarData.forEach((month) => {
      month.periods.forEach((period) => {
        const parentName = period.parent === 'father' ? 'Père' : 'Mère';
        let summary = '';

        if (period.type === 'vacation') {
          summary = `${period.vacationName} - ${parentName}`;
        } else if (period.type === 'weekend') {
          summary = `Week-end - ${parentName}`;
        } else {
          // Période scolaire
          const startDay = period.startDate.toLocaleDateString('fr-FR', { weekday: 'long' });
          const endDay = period.endDate.toLocaleDateString('fr-FR', { weekday: 'long' });
          
          if (startDay === endDay) {
            summary = `Garde - ${parentName} (${startDay})`;
          } else {
            summary = `Garde - ${parentName} (${startDay} au ${endDay})`;
          }
        }

        const event: ICalEvent = {
          uid: `${period.id}-${month.year}@calendrier-garde-alternee.local`,
          dtstart: formatDateTime(period.startDate, period.startTime),
          dtend: getEndDateTime(period),
          summary: summary,
          description: period.notes || `Garde alternée - ${parentName}`,
          location: 'Domicile'
        };

        events.push(event);
      });
    });

    return events;
  };

  const generateICalContent = (): string => {
    const events = generateICalEvents();
    const now = new Date();
    const timestamp = now.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

    let icalContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Calendrier Garde Alternée//NONSGML v1.0//FR
CALSCALE:GREGORIAN
METHOD:PUBLISH
X-WR-CALNAME:Calendrier de Garde Alternée
X-WR-TIMEZONE:Europe/Paris
X-WR-CALDESC:Calendrier de garde alternée des enfants
BEGIN:VTIMEZONE
TZID:Europe/Paris
BEGIN:STANDARD
DTSTART:19701025T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:CET
END:STANDARD
BEGIN:DAYLIGHT
DTSTART:19700329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:CEST
END:DAYLIGHT
END:VTIMEZONE
`;

    events.forEach((event) => {
      icalContent += `BEGIN:VEVENT
UID:${event.uid}
DTSTAMP:${timestamp}
DTSTART:${event.dtstart}
DTEND:${event.dtend}
SUMMARY:${event.summary}
DESCRIPTION:${event.description}
LOCATION:${event.location}
STATUS:CONFIRMED
SEQUENCE:0
END:VEVENT
`;
    });

    icalContent += `END:VCALENDAR`;

    return icalContent;
  };

  const downloadICalFile = () => {
    const icalContent = generateICalContent();
    const blob = new Blob([icalContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `calendrier-garde-alternee-${new Date().getFullYear()}.ics`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return {
    generateICalContent,
    downloadICalFile,
    generateICalEvents
  };
};
