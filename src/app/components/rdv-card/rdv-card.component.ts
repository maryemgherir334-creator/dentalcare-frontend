import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RendezVous } from '../../model/rendez-vous';
import { StatutBadgePipe } from '../../pipe/statut-badge.pipe';

@Component({
  selector: 'app-rdv-card',
  standalone: true,
  imports: [CommonModule, RouterLink, StatutBadgePipe],
  templateUrl: './rdv-card.component.html'
})
export class RdvCardComponent implements OnChanges {
  @Input() rdv!: RendezVous;
  @Output() deleteRdv = new EventEmitter<number>();
  @Output() statusChange = new EventEmitter<{ id: number; statut: string }>();

  borderColor = '#e65100';

  // Met à jour la couleur de bordure dès que l'entrée @Input() rdv change
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['rdv'] && this.rdv) {
      if (this.rdv.statut === 'Confirmé') {
        this.borderColor = '#2e7d32';
      } else if (this.rdv.statut === 'Annulé') {
        this.borderColor = '#c62828';
      } else {
        this.borderColor = '#e65100';
      }
    }
  }

  getBadgeClass(): string {
    if (this.rdv.statut === 'Confirmé') return 'badge-confirme';
    if (this.rdv.statut === 'Annulé') return 'badge-annule';
    return 'badge-attente';
  }

  onConfirmer(): void {
    if (this.rdv.id !== undefined) {
      this.statusChange.emit({ id: this.rdv.id, statut: 'Confirmé' });
    }
  }

  onAnnuler(): void {
    if (this.rdv.id !== undefined) {
      this.statusChange.emit({ id: this.rdv.id, statut: 'Annulé' });
    }
  }

  onDelete(): void {
    if (this.rdv.id !== undefined) {
      this.deleteRdv.emit(this.rdv.id);
    }
  }
}
