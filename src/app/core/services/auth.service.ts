import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { MockApiService } from './mock-api.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  currentUser: any = null;

  constructor(private mockApi: MockApiService, private router: Router) {}

  login(username: string, password: string): boolean {
    const user = this.mockApi.users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      this.currentUser = user;
      localStorage.setItem('user', JSON.stringify(user));
      return true;
    }

    return false;
  }

  getUser() {
    return JSON.parse(localStorage.getItem('user') || 'null');
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}