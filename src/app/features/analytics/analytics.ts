import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.html',
  styleUrls: ['./analytics.css']
})
export class Analytics implements OnInit {

  cars: any[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {

    this.http.get<any[]>('/data/cars.json')
  .subscribe({
    next: (data) => {
      console.log('DATA LOADED:', data);

      this.cars = data;

      this.cdr.detectChanges(); // 🔥 ADD THIS

      this.createStatusChart();
      this.createTypeChart();
      this.createPriceChart();
    },
    error: (err) => {
      console.error('ERROR:', err);
    }
  });

  }

  // ======================
  // 🔢 KPI CALCULATIONS
  // ======================

  get totalCars(): number {
  return this.cars?.length || 0;
  }

  get soldCars(): number {
  return this.cars.filter(c =>
    c['Car Sale Status']?.toLowerCase().trim() === 'sold'
  ).length;
 }

  get unsoldCars(): number {
  return this.cars.filter(c =>
    c['Car Sale Status']?.toLowerCase().replace(' ', '') === 'unsold'
  ).length;
  }

  get totalRevenue(): number {
  return this.cars.reduce((sum, c) => {
    const price = Number(c['Sold Price']);
    return sum + (isNaN(price) ? 0 : price);
  }, 0);
  }

  // ======================
  // 📊 CHARTS
  // ======================

  // 🟢 Sold vs Unsold
  createStatusChart() {
    const ctx = document.getElementById('statusChart') as HTMLCanvasElement;

    if (!ctx) return;

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Sold', 'UnSold'],
        datasets: [{
          data: [this.soldCars, this.unsoldCars],
          backgroundColor: ['#22c55e', '#ef4444'],
          borderWidth: 0
        }]
      },
      options: {
        cutout: '70%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#94a3b8' }
          }
        }
      }
    });
  }

  // 🔵 Car Type Distribution
  createTypeChart() {
    const ctx = document.getElementById('typeChart') as HTMLCanvasElement;

    if (!ctx) return;

    const types = ['SUV', 'Sedan', 'Hatchback'];

    const data = types.map(type =>
      this.cars.filter(c => c['Car Type'] === type).length
    );

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: types,
        datasets: [{
          label: 'Cars',
          data: data,
          backgroundColor: '#6366f1',
          borderRadius: 8
        }]
      },
      options: {
        plugins: {
          legend: { display: false }
        },
        scales: {
          x: { ticks: { color: '#94a3b8' } },
          y: { ticks: { color: '#94a3b8' } }
        }
      }
    });
  }

  // 🟣 Price Trend by Year
  createPriceChart() {
    const ctx = document.getElementById('priceChart') as HTMLCanvasElement;

    if (!ctx) return;

    const years = ['2017', '2019', '2021', '2023'];

    const data = years.map(year =>
      this.cars
        .filter(c => c['Manufactured Year']?.toString() === year)
        .reduce((sum, c) => sum + Number(c['Price'] || 0), 0)
    );

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: years,
        datasets: [{
          label: 'Price Trend',
          data: data,
          borderColor: '#22c55e',
          backgroundColor: 'rgba(34,197,94,0.2)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#22c55e'
        }]
      },
      options: {
        plugins: {
          legend: {
            labels: { color: '#94a3b8' }
          }
        },
        scales: {
          x: { ticks: { color: '#94a3b8' } },
          y: { ticks: { color: '#94a3b8' } }
        }
      }
    });
  }

  exportData() {
  if (!this.cars || this.cars.length === 0) {
    alert('No data to export');
    return;
  }

  const headers = Object.keys(this.cars[0]);

  const rows = this.cars.map(car =>
    headers.map(h => car[h])
  );

  const csvContent =
    [headers, ...rows]
      .map(row => row.map(v => `"${v}"`).join(','))
      .join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement('a');
  a.href = url;
  a.download = 'car_data.csv';
  a.click();
  }
}
