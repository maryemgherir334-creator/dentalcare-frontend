import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { RendezVous } from '../../model/rendez-vous';
import { RendezVousService } from '../../service/rendez-vous.service';
import { AuthService } from '../../service/auth.service';
import { formatHttpError } from '../../service/http-error.util';
import { RdvCardComponent } from '../rdv-card/rdv-card.component';

@Component({
  selector: 'app-rdv-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RdvCardComponent],
  templateUrl: './rdv-list.component.html'
})
export class RdvListComponent implements OnInit, OnDestroy {
  rdvs: RendezVous[] = [];
  searchTerm = '';
  loading = false;
  errorMessage = '';
  successMessage = '';
  private sub = new Subscription();

  constructor(
    private rdvService: RendezVousService,
    private authService: AuthService
  ) {}

  // Charge les rendez-vous depuis l'API Spring Boot à l'initialisation
  ngOnInit(): void {
    this.loadRdv();
  }

  // Libère les abonnements actifs à la destruction du composant
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  loadRdv(): void {
    this.loading = true;
    this.errorMessage = '';
    const currentUser = this.authService.getCurrentUser();
    const filterUser = currentUser && currentUser.role === 'Patient' ? currentUser.username : undefined;

    const s = this.rdvService.getAll(filterUser).subscribe({
      next: (data) => {
        this.rdvs = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Erreur lors du chargement des rendez-vous.');
      }
    });
    this.sub.add(s);
  }

  get filteredRdvs(): RendezVous[] {
    const q = this.searchTerm.trim().toLowerCase();
    if (!q) return this.rdvs;
    return this.rdvs.filter(r =>
      r.patientUsername.toLowerCase().includes(q) ||
      r.medecin.toLowerCase().includes(q) ||
      r.motif.toLowerCase().includes(q) ||
      r.statut.toLowerCase().includes(q)
    );
  }

  onStatusChange(event: { id: number; statut: string }): void {
    this.errorMessage = '';
    this.successMessage = '';
    const s = this.rdvService.updateStatut(event.id, event.statut).subscribe({
      next: (updated) => {
        this.rdvs = this.rdvs.map(r => (r.id === updated.id ? updated : r));
        this.successMessage = `Rendez-vous #${updated.id} mis à jour : ${updated.statut}.`;
      },
      error: (err) => {
        this.errorMessage = formatHttpError(err, 'Erreur lors de la mise à jour du statut.');
      }
    });
    this.sub.add(s);
  }

  onDeleteRdv(id: number): void {
    this.errorMessage = '';
    this.successMessage = '';
    const s = this.rdvService.delete(id).subscribe({
      next: () => {
        this.rdvs = this.rdvs.filter(r => r.id !== id);
        this.successMessage = `Rendez-vous #${id} supprimé.`;
      },
      error: (err) => {
        this.errorMessage = formatHttpError(err, 'Erreur lors de la suppression du rendez-vous.');
      }
    });
    this.sub.add(s);
  }
}
