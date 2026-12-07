import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { RdvListComponent } from './components/rdv-list/rdv-list.component';
import { RdvFormComponent } from './components/rdv-form/rdv-form.component';
import { RdvDetailsComponent } from './components/rdv-details/rdv-details.component';
import { PatientListComponent } from './components/patient-list/patient-list.component';
import { PatientFormComponent } from './components/patient-form/patient-form.component';
import { PatientDetailsComponent } from './components/patient-details/patient-details.component';
import { DocumentListComponent } from './components/document-list/document-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'rdv', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  { path: 'rdv', component: RdvListComponent },
  { path: 'rdv/add', component: RdvFormComponent },
  { path: 'rdv/edit/:id', component: RdvFormComponent },
  { path: 'rdv/:id', component: RdvDetailsComponent },

  { path: 'patients', component: PatientListComponent },
  { path: 'patients/add', component: PatientFormComponent },
  { path: 'patients/edit/:cin', component: PatientFormComponent },
  { path: 'patients/:cin', component: PatientDetailsComponent },

  { path: 'documents', component: DocumentListComponent },

  { path: '**', redirectTo: 'rdv' }
];
