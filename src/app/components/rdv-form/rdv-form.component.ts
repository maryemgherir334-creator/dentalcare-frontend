import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HEURES_DISPONIBLES, MEDECINS, STATUTS_RDV } from '../../model/rendez-vous';
import { RendezVousService } from '../../service/rendez-vous.service';
import { AuthService } from '../../service/auth.service';
import { formatHttpError } from '../../service/http-error.util';

@Component({
  selector: 'app-rdv-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './rdv-form.component.html'
})
export class RdvFormComponent implements OnInit {
  rdvForm: FormGroup;
  medecins = MEDECINS;
  heures = HEURES_DISPONIBLES;
  statuts = STATUTS_RDV;

  isEditMode = false;
  rdvId?: number;
  loading = false;
  notFound = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private rdvService: RendezVousService,
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    const currentUser = this.authService.getCurrentUser();
    const defaultUsername = currentUser?.role === 'Patient' ? currentUser.username : '';
    const todayIso = new Date().toISOString().split('T')[0];

    this.rdvForm = this.fb.group({
      patientUsername: [defaultUsername, [Validators.required, Validators.minLength(3), Validators.pattern(/\S/)]],
      medecin: [this.medecins[0], Validators.required],
      date: [todayIso, Validators.required],
      heure: [this.heures[0], Validators.required],
      motif: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/\S/)]],
      statut: ['En attente', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.rdvId = Number(idParam);
      this.loading = true;

      this.rdvService.getById(this.rdvId).subscribe({
        next: (rdv) => {
          this.rdvForm.patchValue(rdv);
          this.loading = false;
        },
        error: (err) => {
          this.loading = false;
          this.notFound = err.status === 404;
          this.errorMessage = formatHttpError(err, 'Impossible de charger ce rendez-vous.');
        }
      });
    }
  }

  onSubmit(): void {
    if (this.rdvForm.invalid) {
      this.rdvForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const raw = this.rdvForm.value;
    const payload = {
      ...raw,
      patientUsername: (raw.patientUsername || '').trim(),
      motif: (raw.motif || '').trim()
    };

    const request$ = this.isEditMode && this.rdvId !== undefined
      ? this.rdvService.update(this.rdvId, payload)
      : this.rdvService.create(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/rdv']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Erreur lors de l’enregistrement du rendez-vous.');
      }
    });
  }
}
