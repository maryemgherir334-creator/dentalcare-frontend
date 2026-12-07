import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UserService } from '../../service/user.service';
import { formatHttpError } from '../../service/http-error.util';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './patient-form.component.html'
})
export class PatientFormComponent implements OnInit {
  patientForm: FormGroup;
  isEditMode = false;
  cinParam = '';
  loading = false;
  notFound = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.patientForm = this.fb.group({
      cin: ['', [Validators.required, Validators.minLength(4), Validators.pattern(/\S/)]],
      fname: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/\S/)]],
      lname: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/\S/)]],
      username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/\S/)]],
      pwd: ['', [Validators.required, Validators.minLength(6), Validators.pattern(/\S/)]],
      dateNaissance: [''],
      role: ['Patient']
    });
  }

  ngOnInit(): void {
    const cin = this.route.snapshot.paramMap.get('cin');
    if (cin) {
      this.isEditMode = true;
      this.cinParam = cin;
      this.patientForm.get('cin')?.disable();
      this.loading = true;

      this.userService.getByCin(cin).subscribe({
        next: (user) => {
          this.patientForm.patchValue(user);
          this.loading = false;
        },
        error: (err) => {
          this.loading = false;
          this.notFound = err.status === 404;
          this.errorMessage = formatHttpError(err, 'Impossible de charger ce patient.');
        }
      });
    }
  }

  onSubmit(): void {
    if (this.patientForm.invalid) {
      this.patientForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    const raw = this.patientForm.getRawValue();
    const payload = {
      ...raw,
      cin: (raw.cin || '').trim(),
      fname: (raw.fname || '').trim(),
      lname: (raw.lname || '').trim(),
      username: (raw.username || '').trim(),
      role: 'Patient'
    };

    const request$ = this.isEditMode
      ? this.userService.update(this.cinParam, payload)
      : this.userService.create(payload);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Erreur lors de l’enregistrement du patient.');
      }
    });
  }
}
