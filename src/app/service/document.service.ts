import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DocumentMedical } from '../model/document';

@Injectable({ providedIn: 'root' })
export class DocumentService {
  private readonly apiUrl = 'http://localhost:8080/api/documents';

  constructor(private http: HttpClient) {}

  getAll(patientUsername?: string): Observable<DocumentMedical[]> {
    if (patientUsername) {
      return this.http.get<DocumentMedical[]>(`${this.apiUrl}?patientUsername=${encodeURIComponent(patientUsername)}`);
    }
    return this.http.get<DocumentMedical[]>(this.apiUrl);
  }

  getById(id: number): Observable<DocumentMedical> {
    return this.http.get<DocumentMedical>(`${this.apiUrl}/${id}`);
  }

  create(doc: DocumentMedical): Observable<DocumentMedical> {
    return this.http.post<DocumentMedical>(this.apiUrl, doc);
  }

  update(id: number, doc: DocumentMedical): Observable<DocumentMedical> {
    return this.http.put<DocumentMedical>(`${this.apiUrl}/${id}`, doc);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
