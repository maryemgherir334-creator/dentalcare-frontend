import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DocumentMedical, TYPES_DOCUMENTS } from '../../model/document';
import { DocumentService } from '../../service/document.service';
import { AuthService } from '../../service/auth.service';
import { formatHttpError } from '../../service/http-error.util';

@Component({
  selector: 'app-document-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './document-list.component.html'
})
export class DocumentListComponent implements OnInit {
  documents: DocumentMedical[] = [];
  typesDocuments = TYPES_DOCUMENTS;
  docForm: FormGroup;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private documentService: DocumentService,
    private authService: AuthService
  ) {
    const currentUser = this.authService.getCurrentUser();
    const defaultUsername = currentUser?.role === 'Patient' ? currentUser.username : '';
    this.docForm = this.fb.group({
      patientUsername: [defaultUsername, [Validators.required, Validators.minLength(3), Validators.pattern(/\S/)]],
      nomFichier: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/\S/)]],
      typeDoc: [this.typesDocuments[0], Validators.required],
      chemin: ['']
    });
  }

  ngOnInit(): void {
    this.loadDocuments();
  }

  loadDocuments(): void {
    this.loading = true;
    this.errorMessage = '';
    const currentUser = this.authService.getCurrentUser();
    const filterUser = currentUser && currentUser.role === 'Patient' ? currentUser.username : undefined;

    this.documentService.getAll(filterUser).subscribe({
      next: (data) => {
        this.documents = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Erreur lors du chargement des documents.');
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.docForm.patchValue({
        nomFichier: file.name,
        chemin: `uploads/${file.name}`
      });
    }
  }

  onSubmit(fileInput?: HTMLInputElement): void {
    if (this.docForm.invalid) {
      this.docForm.markAllAsTouched();
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    const formVal = this.docForm.value;
    const payload: DocumentMedical = {
      ...formVal,
      patientUsername: (formVal.patientUsername || '').trim(),
      nomFichier: (formVal.nomFichier || '').trim()
    };

    this.documentService.create(payload).subscribe({
      next: (created) => {
        this.documents = [created, ...this.documents];
        this.successMessage = 'Document ajouté avec succès.';
        this.docForm.patchValue({ nomFichier: '', chemin: '' });
        this.docForm.get('nomFichier')?.markAsUntouched();
        this.docForm.get('nomFichier')?.markAsPristine();
        if (fileInput) {
          fileInput.value = '';
        }
      },
      error: (err) => {
        this.errorMessage = formatHttpError(err, "Erreur lors de l'ajout du document.");
      }
    });
  }

  onDelete(id?: number): void {
    if (id === undefined) return;
    this.errorMessage = '';
    this.successMessage = '';
    this.documentService.delete(id).subscribe({
      next: () => {
        this.documents = this.documents.filter(d => d.id !== id);
        this.successMessage = 'Document supprimé.';
      },
      error: (err) => {
        this.errorMessage = formatHttpError(err, 'Erreur lors de la suppression du document.');
      }
    });
  }
}
