import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { RendezVous } from '../../model/rendez-vous';
import { RendezVousService } from '../../service/rendez-vous.service';
import { formatHttpError } from '../../service/http-error.util';
import { StatutBadgePipe } from '../../pipe/statut-badge.pipe';

@Component({
  selector: 'app-rdv-details',
  standalone: true,
  imports: [CommonModule, RouterLink, StatutBadgePipe],
  templateUrl: './rdv-details.component.html'
})
export class RdvDetailsComponent implements OnInit {
  rdv?: RendezVous;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private rdvService: RendezVousService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.rdvService.getById(id).subscribe({
      next: (data) => {
        this.rdv = data;
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = formatHttpError(err, 'Rendez-vous introuvable.');
      }
    });
  }

  supprimer(): void {
    if (!this.rdv?.id) return;
    this.rdvService.delete(this.rdv.id).subscribe({
      next: () => this.router.navigate(['/rdv']),
      error: (err) => {
        this.errorMessage = formatHttpError(err, 'Impossible de supprimer le rendez-vous.');
      }
    });
  }
}
