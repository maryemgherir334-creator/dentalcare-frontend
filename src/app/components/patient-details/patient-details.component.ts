import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { User } from '../../model/user';
import { UserService } from '../../service/user.service';
import { formatHttpError } from '../../service/http-error.util';

@Component({
  selector: 'app-patient-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-details.component.html'
})
export class PatientDetailsComponent implements OnInit {
  patient?: User;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const cin = this.route.snapshot.paramMap.get('cin') || '';
    this.userService.getByCin(cin).subscribe({
      next: (data) => {
        this.patient = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Patient introuvable.');
      }
    });
  }

  supprimer(): void {
    if (!this.patient) return;
    this.userService.delete(this.patient.cin).subscribe({
      next: () => this.router.navigate(['/patients']),
      error: (err) => {
        this.errorMessage = formatHttpError(err, 'Impossible de supprimer ce patient.');
      }
    });
  }
}
