import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statutBadge',
  standalone: true
})
export class StatutBadgePipe implements PipeTransform {
  transform(statut: string | undefined): string {
    switch (statut) {
      case 'Confirmé':
        return '✓ Confirmé';
      case 'Annulé':
        return '✗ Annulé';
      case 'En attente':
      default:
        return '⏳ En attente';
    }
  }
}
