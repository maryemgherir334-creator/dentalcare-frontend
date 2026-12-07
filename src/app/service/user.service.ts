import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../model/user';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  getPatients(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}?role=Patient`);
  }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }

  getByCin(cin: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${encodeURIComponent(cin)}`);
  }

  create(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  update(cin: string, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${encodeURIComponent(cin)}`, user);
  }

  delete(cin: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${encodeURIComponent(cin)}`);
  }
}
