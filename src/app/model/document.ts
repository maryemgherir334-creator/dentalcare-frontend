export interface DocumentMedical {
  id?: number;
  patientUsername: string;
  nomFichier: string;
  typeDoc: string;
  chemin: string;
  dateUpload?: string;
}

export const TYPES_DOCUMENTS: string[] = [
  'Analyse de sang',
  'Assurance médicale',
  'Radio / Radiographie',
  'Ordonnance',
  'Compte rendu',
  'Autre'
];
