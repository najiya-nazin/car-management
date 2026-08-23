import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../user.model';
import { Users } from '../users';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-users-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList {

  users$: Observable<User[]>;

  constructor(private usersService: Users, private router: Router) {
    this.users$ = this.usersService.getUsers();
  }

  addUser() {
    this.router.navigate(['/users/add']);
  }

  editUser(id: number) {
    this.router.navigate(['/users/edit', id]);
  }

  deleteUser(id: number) {
    const confirmDelete = confirm('Are you sure?');
    if (confirmDelete) {
      this.usersService.deleteUser(id);
    }
  }
}



