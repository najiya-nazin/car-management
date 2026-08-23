import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Users } from '../users';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../user.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './users-form.html',
  styleUrl: './users-form.css',
})
export class UsersForm {
  userForm: FormGroup;
  isEditMode = false;
  userId!: number;

  constructor(
    private fb: FormBuilder,
    private usersService: Users,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.userId = +id;

      const user = this.usersService.getUserById(this.userId);

      if (user) {
        this.userForm.patchValue({
          name: user.name,
          email: user.email,
          role: user.role
        });
      }
    }
  }

  onSubmit() {

    if (this.userForm.invalid) return;

    const userData: User = {
      id: this.isEditMode ? this.userId : 0,
      ...this.userForm.value
    };

    if (this.isEditMode) {
      this.usersService.updateUser(userData);
    } else {
      this.usersService.addUser(userData);
    }

    this.router.navigate(['/users']);
  }
}


