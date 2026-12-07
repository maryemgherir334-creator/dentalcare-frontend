import { HttpErrorResponse } from '@angular/common/http';

export function formatHttpError(err: HttpErrorResponse, fallback: string): string {
  if (err.status === 0) {
    return 'Impossible de joindre le serveur Spring Boot (vérifiez qu’il tourne sur le port 8080).';
  }
  if (err.status === 404) {
    return err.error?.message || 'Ressource introuvable (404).';
  }
  return err.error?.message || fallback;
}
