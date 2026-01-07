import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/api/auth/login'; // tu backend

  constructor(private http: HttpClient) {}

  login(data: { email: string; password: string }): Observable<any> {
    console.log(data);
    
    return this.http.post(this.apiUrl, data);
  }
}
