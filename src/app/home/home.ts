import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  products: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get('https://restaurantapi.stepacademy.ge/api/products')
      .subscribe({
        next: (res: any) => {
          console.log('API DATA:', res); // 👈 
          this.products = res;
        },
        error: (err) => {
          console.log('API ERROR:', err);
        }
      });
  }

  addToCart(product: any) {
    console.log(product);
  }
}