import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm!: FormGroup;

    loading = false;
    error = '';

    constructor(
      private fb: FormBuilder,
      private authService: Auth,
      private router: Router
    ) {

      this.loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
      });
    }

    onSubmit() {
      if (this.loginForm.invalid) return;

      this.loading = true;

      const email = this.loginForm.get('email')?.value;
      const password = this.loginForm.get('password')?.value;

      this.authService.login(email!, password!)
        .subscribe(res => {
          this.loading = false;

          if (res) {
            console.log('Navigating to dashboard');
            this.router.navigate(['/dashboard']);
          } else {
            this.error = 'Invalid credentials';
          }
        });
    }
}



