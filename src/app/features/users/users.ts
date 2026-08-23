import { Injectable } from '@angular/core';
import { User } from './user.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Users {

  private users: User[] = [
    { id: 1, name: 'john', email: 'john@gmail.com', role: 'Admin' },
    { id: 2, name: 'rahul', email: 'rahul@gmail.com', role: 'User' }
  ];

  private usersSubject = new BehaviorSubject<User[]>(this.users);
  users$ = this.usersSubject.asObservable();

  getUsers(): Observable<User[]> {
    return this.users$;
  }

  getUserById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  addUser(user: User) {
    user.id = Date.now();
    this.users.push(user);
    this.usersSubject.next(this.users);
  }

  updateUser(updatedUser: User) {
    const index = this.users.findIndex(u => u.id === updatedUser.id);
    if (index !== -1) {
      this.users[index] = updatedUser;
      this.usersSubject.next(this.users);
    }
  }

  deleteUser(id: number) {
    this.users = this.users.filter(user => user.id !== id);
    this.usersSubject.next(this.users);
  }
}



