import { Component, inject, ViewChild } from '@angular/core';
import { Button } from '../../shared/button/button';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../../services/auth';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [Button, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  private toast =inject(ToastService)

  submitted = false;
  loginForm!: FormGroup;
  
 

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]+$/),
        ],
      ],
    });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  navigateToDashboard() {
    
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
        console.log('Login OK', response);
        this.toast.mostrar(
          'Operación exitosa',
          'Bienvenido',
          'success'
        );
        // Ejemplo: guardar token
        localStorage.setItem('token', response.token);

        this.router.navigate(['/dashboard']);
      },
      error: (err: any) => {
        let mensaje = err?.error?.message || err?.message || 'Ocurrió un error inesperado';

        if (err?.error instanceof TypeError) {
          mensaje = 'No se pudo conectar con el servidor';
          this.toast.mostrar(
            'Uups',
            mensaje,
            'error'
          );
          return
        }

        this.toast.mostrar(
          'Uups',
          mensaje,
          'error'
        );
        console.log(err);
        

        console.error('Error de login', err?.error);
      },
    });
    /* this.router.navigate(['/dashboard']); */
  }
}
