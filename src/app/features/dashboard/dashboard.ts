import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Observable } from 'rxjs';
import { Auth } from '../auth/auth';
import { Car } from '../cars/car';
import { Car_model } from '../cars/car.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {

  cars$!: Observable<Car_model[]>;

  filters = {
    manufacturer: '',
    type: '',
    energy: '',
    location: '',
    yearFrom: '',
    yearTo: '',
    priceFrom: '',
    priceTo: '',
    search: ''
  };

  constructor(
    private auth: Auth,
    private router: Router,
    private carService: Car
  ) {}

  ngOnInit(): void {
    this.cars$ = this.carService.cars$;
    this.carService.loadCars();
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  applyFilters(): void {
    this.carService.filterCars(this.filters);
  }

  resetFilters(): void {
    this.filters = {
      manufacturer: '',
      type: '',
      energy: '',
      location: '',
      yearFrom: '',
      yearTo: '',
      priceFrom: '',
      priceTo: '',
      search: ''
    };

    this.carService.filterCars(this.filters);
  }
}



