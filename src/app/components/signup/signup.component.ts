import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../service/auth.service';
import { ROLES } from '../../model/user';
import { formatHttpError } from '../../service/http-error.util';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html'
})
export class SignupComponent {
  signupForm: FormGroup;
  roles = ROLES;
  errorMessage = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      cin: ['', [Validators.required, Validators.minLength(4), Validators.pattern(/\S/)]],
      fname: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/\S/)]],
      lname: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/\S/)]],
      username: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/\S/)]],
      pwd: ['', [Validators.required, Validators.minLength(6), Validators.pattern(/\S/)]],
      dateNaissance: [''],
      role: ['Patient', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }
    this.loading = true;
    this.errorMessage = '';

    const raw = this.signupForm.value;
    const payload = {
      ...raw,
      cin: (raw.cin || '').trim(),
      fname: (raw.fname || '').trim(),
      lname: (raw.lname || '').trim(),
      username: (raw.username || '').trim()
    };

    this.authService.signup(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, "Erreur lors de l'inscription.");
      }
    });
  }
}
