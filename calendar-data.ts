/**
 * Swiss Design Calendar - Data Structure
 * Violet (#6366F1) for Father, Orange (#FB923C) for Mother
 * New structure: Monday-Tuesday Father, Wednesday transition, Thursday-Friday Mother
 */

export type Parent = 'father' | 'mother';

export interface Period {
  id: string;
  parent?: Parent;
  startDate: Date;
  endDate: Date;
  startTime?: string; // e.g., "19h", "matin", "soir"
  endTime?: string;
  type: 'vacation' | 'school' | 'weekend' | 'holiday';
  vacationName?: string; // e.g., "Vacances de Noël"
  holidayName?: string; // e.g., "Jour de l'An"
  notes?: string;
}

export interface MonthData {
  month: string;
  year: number;
  periods: Period[];
}

// Helper to create dates
const d = (year: number, month: number, day: number) => new Date(year, month - 1, day);

export const calendarData: MonthData[] = [
  {
    month: 'Décembre',
    year: 2025,
    periods: [
      // Semaine 49 (lun-mar père)
      {
        id: 'dec-w49-lun-mar',
        parent: 'father',
        startDate: d(2025, 12, 1),
        endDate: d(2025, 12, 2),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'dec-w49-mer',
        parent: 'mother',
        startDate: d(2025, 12, 3),
        endDate: d(2025, 12, 3),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'dec-w49-jeu',
        parent: 'mother',
        startDate: d(2025, 12, 4),
        endDate: d(2025, 12, 4),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'dec-w49-ven',
        parent: 'father',
        startDate: d(2025, 12, 5),
        endDate: d(2025, 12, 5),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Week-end semaine 49 (impaire - père)
      {
        id: 'dec-w49-weekend',
        parent: 'father',
        startDate: d(2025, 12, 5),
        endDate: d(2025, 12, 8),
        startTime: 'soir',
        endTime: 'matin',
        type: 'weekend'
      },
      // Semaine 50 (lun-mar père)
      {
        id: 'dec-w50-lun-mar',
        parent: 'father',
        startDate: d(2025, 12, 8),
        endDate: d(2025, 12, 9),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'dec-w50-mer',
        parent: 'mother',
        startDate: d(2025, 12, 10),
        endDate: d(2025, 12, 10),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'dec-w50-jeu',
        parent: 'mother',
        startDate: d(2025, 12, 11),
        endDate: d(2025, 12, 11),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'dec-w50-ven',
        parent: 'mother',
        startDate: d(2025, 12, 12),
        endDate: d(2025, 12, 12),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Week-end semaine 50 (paire - mère)
      {
        id: 'dec-w50-weekend',
        parent: 'mother',
        startDate: d(2025, 12, 12),
        endDate: d(2025, 12, 15),
        startTime: 'soir',
        endTime: 'matin',
        type: 'weekend'
      },
      // Semaine 51 (lun-mar père)
      {
        id: 'dec-w51-lun-mar',
        parent: 'father',
        startDate: d(2025, 12, 15),
        endDate: d(2025, 12, 16),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'dec-w51-mer',
        parent: 'mother',
        startDate: d(2025, 12, 17),
        endDate: d(2025, 12, 17),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'dec-w51-jeu',
        parent: 'mother',
        startDate: d(2025, 12, 18),
        endDate: d(2025, 12, 18),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'dec-w51-ven',
        parent: 'father',
        startDate: d(2025, 12, 19),
        endDate: d(2025, 12, 19),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Vacances de Noël (inversées 2025)
      {
        id: 'dec-noel-mother',
        parent: 'mother',
        startDate: d(2025, 12, 20),
        endDate: d(2025, 12, 27),
        startTime: 'matin',
        endTime: '19h',
        type: 'vacation',
        vacationName: 'Vacances de Noël',
        notes: 'Première moitié des vacances'
      },
      {
        id: 'dec-noel-father',
        parent: 'father',
        startDate: d(2025, 12, 27),
        endDate: d(2026, 1, 5),
        startTime: '19h',
        endTime: 'matin',
        type: 'vacation',
        vacationName: 'Vacances de Noël',
        notes: 'Deuxième moitié des vacances'
      }
    ]
  },
  {
    month: 'Janvier',
    year: 2026,
    periods: [
      // Jour de l'An
      {
        id: 'jan-new-year',
        startDate: d(2026, 1, 1),
        endDate: d(2026, 1, 1),
        type: 'holiday',
        holidayName: 'Jour de l\'An'
      },
      // Reprise - Semaine 2 (lun-mar père)
      {
        id: 'jan-w2-lun-mar',
        parent: 'father',
        startDate: d(2026, 1, 5),
        endDate: d(2026, 1, 6),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w2-mer',
        parent: 'mother',
        startDate: d(2026, 1, 7),
        endDate: d(2026, 1, 7),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'jan-w2-jeu',
        parent: 'mother',
        startDate: d(2026, 1, 8),
        endDate: d(2026, 1, 8),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w2-ven',
        parent: 'mother',
        startDate: d(2026, 1, 9),
        endDate: d(2026, 1, 9),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Week-end semaine 2 (paire - mère)
      {
        id: 'jan-w2-weekend',
        parent: 'mother',
        startDate: d(2026, 1, 9),
        endDate: d(2026, 1, 12),
        startTime: 'soir',
        endTime: 'matin',
        type: 'weekend'
      },
      // Semaine 3 (lun-mar père)
      {
        id: 'jan-w3-lun-mar',
        parent: 'father',
        startDate: d(2026, 1, 12),
        endDate: d(2026, 1, 13),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w3-mer',
        parent: 'mother',
        startDate: d(2026, 1, 14),
        endDate: d(2026, 1, 14),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'jan-w3-jeu',
        parent: 'mother',
        startDate: d(2026, 1, 15),
        endDate: d(2026, 1, 15),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w3-ven',
        parent: 'father',
        startDate: d(2026, 1, 16),
        endDate: d(2026, 1, 16),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Week-end semaine 3 (impaire - père)
      {
        id: 'jan-w3-weekend',
        parent: 'father',
        startDate: d(2026, 1, 16),
        endDate: d(2026, 1, 19),
        startTime: 'soir',
        endTime: 'matin',
        type: 'weekend'
      },
      // Semaine 4 (lun-mar père)
      {
        id: 'jan-w4-lun-mar',
        parent: 'father',
        startDate: d(2026, 1, 19),
        endDate: d(2026, 1, 20),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w4-mer',
        parent: 'mother',
        startDate: d(2026, 1, 21),
        endDate: d(2026, 1, 21),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'jan-w4-jeu',
        parent: 'mother',
        startDate: d(2026, 1, 22),
        endDate: d(2026, 1, 22),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w4-ven',
        parent: 'mother',
        startDate: d(2026, 1, 23),
        endDate: d(2026, 1, 23),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Week-end semaine 4 (paire - mère)
      {
        id: 'jan-w4-weekend',
        parent: 'mother',
        startDate: d(2026, 1, 23),
        endDate: d(2026, 1, 26),
        startTime: 'soir',
        endTime: 'matin',
        type: 'weekend'
      },
      // Semaine 5 (lun-mar père)
      {
        id: 'jan-w5-lun-mar',
        parent: 'father',
        startDate: d(2026, 1, 26),
        endDate: d(2026, 1, 27),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w5-mer',
        parent: 'mother',
        startDate: d(2026, 1, 28),
        endDate: d(2026, 1, 28),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'jan-w5-jeu',
        parent: 'mother',
        startDate: d(2026, 1, 29),
        endDate: d(2026, 1, 29),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'jan-w5-ven',
        parent: 'father',
        startDate: d(2026, 1, 30),
        endDate: d(2026, 1, 30),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Week-end semaine 5 (impaire - père)
      {
        id: 'jan-w5-weekend',
        parent: 'father',
        startDate: d(2026, 1, 30),
        endDate: d(2026, 2, 2),
        startTime: 'soir',
        endTime: 'matin',
        type: 'weekend'
      }
    ]
  },
  {
    month: 'Février',
    year: 2026,
    periods: [
      // Semaine 6 (lun-mar père)
      {
        id: 'feb-w6-lun-mar',
        parent: 'father',
        startDate: d(2026, 2, 2),
        endDate: d(2026, 2, 3),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'feb-w6-mer',
        parent: 'mother',
        startDate: d(2026, 2, 4),
        endDate: d(2026, 2, 4),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'feb-w6-jeu',
        parent: 'mother',
        startDate: d(2026, 2, 5),
        endDate: d(2026, 2, 5),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'feb-w6-ven',
        parent: 'mother',
        startDate: d(2026, 2, 6),
        endDate: d(2026, 2, 6),
        startTime: 'matin',
        endTime: 'soir',
        type: 'school'
      },
      // Vacances d'hiver
      {
        id: 'feb-hiver-mother',
        parent: 'mother',
        startDate: d(2026, 2, 6),
        endDate: d(2026, 2, 13),
        startTime: 'soir',
        endTime: '19h',
        type: 'vacation',
        vacationName: 'Vacances d\'hiver',
        notes: 'Semaine 6 (paire) - Changement à 19h'
      },
      {
        id: 'feb-hiver-father',
        parent: 'father',
        startDate: d(2026, 2, 13),
        endDate: d(2026, 2, 20),
        startTime: '19h',
        endTime: '19h',
        type: 'vacation',
        vacationName: 'Vacances d\'hiver',
        notes: 'Semaine 7 (impaire) - Changement à 19h'
      },
      {
        id: 'feb-hiver-mother-end',
        parent: 'mother',
        startDate: d(2026, 2, 20),
        endDate: d(2026, 2, 23),
        startTime: '19h',
        endTime: 'matin',
        type: 'vacation',
        vacationName: 'Vacances d\'hiver',
        notes: 'Dernier week-end rattaché à la reprise'
      },
      // Reprise - Semaine 8 (lun-mar père)
      {
        id: 'feb-w8-lun-mar',
        parent: 'father',
        startDate: d(2026, 2, 23),
        endDate: d(2026, 2, 24),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school'
      },
      {
        id: 'feb-w8-mer',
        parent: 'mother',
        startDate: d(2026, 2, 25),
        endDate: d(2026, 2, 25),
        startTime: 'matin',
        endTime: 'matin',
        type: 'school',
        notes: 'Jour de transition'
      },
      {
        id: 'feb-w8-jeu',
        parent: 'mother',
        startDate: d(2026, 2, 26),