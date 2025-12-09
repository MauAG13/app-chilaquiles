import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  credenciales = {
    usuario: '',
    password: ''
  };

  errorLogin: boolean = false;

  constructor(
    private dataService: DataService,
    private router: Router
  ) { }

  login() {
    this.dataService.login(this.credenciales).subscribe({
      next: (res) => {
        localStorage.setItem('admin_token', 'true');
        this.router.navigate(['/admin']);
      },
      error: (err) => {
        console.error(err);
        this.errorLogin = true;
      }
    });
  }
}