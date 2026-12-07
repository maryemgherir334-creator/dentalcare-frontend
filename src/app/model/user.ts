export interface User {
  cin: string;
  fname: string;
  lname: string;
  username: string;
  pwd: string;
  role: 'Patient' | 'Admin' | string;
  dateNaissance?: string;
}

export const ROLES: string[] = ['Patient', 'Admin'];
