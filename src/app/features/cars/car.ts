import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Car_model } from './car.model';


@Injectable({
  providedIn: 'root',
})
export class Car {

  private allCars: any[] = [];
  private carsSubject = new BehaviorSubject<Car_model[]>([]);
  cars$ = this.carsSubject.asObservable();
  private filters: any = {};

  constructor(private http: HttpClient) {}

  loadCars() {
    this.http.get<any[]>('/data/cars.json')
      .subscribe(data => {
        this.allCars = data;
        this.carsSubject.next(data);
      });
  }

  filterCars(filters: any): void {

  let filtered = this.allCars.filter(car => {

    return (

      (!filters.manufacturer ||
        car["Manufacturer Name"].toLowerCase().includes(filters.manufacturer.toLowerCase()))

      &&

      (!filters.type ||
        car["Car Type"].toLowerCase().includes(filters.type.toLowerCase()))

      &&

      (!filters.energy ||
        car.Energy.toLowerCase().includes(filters.energy.toLowerCase()))

      &&

      (!filters.location ||
        car.Location.toLowerCase().includes(filters.location.toLowerCase()))

      &&

      (!filters.yearFrom ||
        car["Manufactured Year"] >= +filters.yearFrom)

      &&

      (!filters.yearTo ||
        car["Manufactured Year"] <= +filters.yearTo)

      &&

      (!filters.priceFrom ||
        car.Price >= +filters.priceFrom)

      &&

      (!filters.priceTo ||
        car.Price <= +filters.priceTo)

      &&

      (!filters.search ||
        car["Car Name"].toLowerCase().includes(filters.search.toLowerCase()) ||
        car.ID.toLowerCase().includes(filters.search.toLowerCase()) ||
        car["Sales Agent Name"].toLowerCase().includes(filters.search.toLowerCase())
      )

    );

  });

  this.carsSubject.next(filtered);
}
}




