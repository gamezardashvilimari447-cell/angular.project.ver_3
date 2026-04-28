// import { Component } from '@angular/core';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-error',
//   imports: [],
//   templateUrl: './error.html',
//   styleUrl: './error.css',
// })
// export class Error {  constructor(private router: Router) {}

//   goHome() {
//     this.router.navigate(['/home']);
//   }}
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-error',
  standalone: true,
  templateUrl: './error.html',
  styleUrls: ['./error.css']
})
export class Error {

  constructor(private router: Router) {}

  goHome() {
    this.router.navigate(['/home']);
  }
}