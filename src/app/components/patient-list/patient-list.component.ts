import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { User } from '../../model/user';
import { UserService } from '../../service/user.service';
import { formatHttpError } from '../../service/http-error.util';
import { PatientCardComponent } from '../patient-card/patient-card.component';

@Component({
  selector: 'app-patient-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PatientCardComponent],
  templateUrl: './patient-list.component.html'
})
export class PatientListComponent implements OnInit, OnDestroy {
  patients: User[] = [];
  searchTerm = '';
  loading = false;
  errorMessage = '';
  successMessage = '';
  private sub = new Subscription();

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  loadPatients(): void {
    this.loading = true;
    this.errorMessage = '';
    const s = this.userService.getPatients().subscribe({
      next: (data) => {
        this.patients = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Erreur lors du chargement des patients.');
      }
    });
    this.sub.add(s);
  }

  get filteredPatients(): User[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.patients;
    return this.patients.filter(p =>
      p.fname.toLowerCase().includes(q) ||
      p.lname.toLowerCase().includes(q) ||
      p.username.toLowerCase().includes(q) ||
      p.cin.toLowerCase().includes(q)
    );
  }

  onDeletePatient(cin: string): void {
    this.errorMessage = '';
    this.successMessage = '';
    const s = this.userService.delete(cin).subscribe({
      next: () => {
        this.patients = this.patients.filter(p => p.cin !== cin);
        this.successMessage = `Patient (CIN : ${cin}) supprimé avec succès.`;
      },
      error: (err) => {
        this.errorMessage = formatHttpError(err, 'Erreur lors de la suppression du patient.');
      }
    });
    this.sub.add(s);
  }
}
