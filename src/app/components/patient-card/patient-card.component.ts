import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { User } from '../../model/user';

@Component({
  selector: 'app-patient-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './patient-card.component.html'
})
export class PatientCardComponent {
  @Input() patient!: User;
  @Output() deletePatient = new EventEmitter<string>();

  onDelete(): void {
    this.deletePatient.emit(this.patient.cin);
  }
}
