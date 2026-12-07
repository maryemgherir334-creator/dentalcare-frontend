import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RendezVous } from '../model/rendez-vous';

@Injectable({ providedIn: 'root' })
export class RendezVousService {
  private readonly apiUrl = 'http://localhost:8080/api/rdv';

  constructor(private http: HttpClient) {}

  getAll(patientUsername?: string): Observable<RendezVous[]> {
    if (patientUsername) {
      return this.http.get<RendezVous[]>(`${this.apiUrl}?patientUsername=${encodeURIComponent(patientUsername)}`);
    }
    return this.http.get<RendezVous[]>(this.apiUrl);
  }

  getById(id: number): Observable<RendezVous> {
    return this.http.get<RendezVous>(`${this.apiUrl}/${id}`);
  }

  create(rdv: RendezVous): Observable<RendezVous> {
    return this.http.post<RendezVous>(this.apiUrl, rdv);
  }

  update(id: number, rdv: RendezVous): Observable<RendezVous> {
    return this.http.put<RendezVous>(`${this.apiUrl}/${id}`, rdv);
  }

  updateStatut(id: number, statut: string): Observable<RendezVous> {
    return this.http.patch<RendezVous>(`${this.apiUrl}/${id}/statut`, { statut });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
