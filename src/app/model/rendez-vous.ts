export interface RendezVous {
  id?: number;
  patientUsername: string;
  medecin: string;
  date: string;
  heure: string;
  motif: string;
  statut: 'En attente' | 'Confirmé' | 'Annulé' | string;
}

export const MEDECINS: string[] = [
  'Dr. Ben Ali - Dentiste',
  'Dr. Mansour - Orthodontiste',
  'Dr. Trabelsi - Parodontiste'
];

export const HEURES_DISPONIBLES: string[] = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
];

export const STATUTS_RDV: string[] = ['En attente', 'Confirmé', 'Annulé'];
