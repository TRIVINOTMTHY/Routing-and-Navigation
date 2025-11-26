import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule, CommonModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  // 1. Text Interpolation properties
  message: string = 'Welcome to Angular Data Binding!';
  clickCount: number = 0;

  // 2. Property Binding properties
  imageUrl: string = 'https://angular.io/assets/images/logos/angular/angular.svg';
  isDisabled: boolean = false;

  // 3. Style Binding properties
  textColor: string = 'blue';
  fontSize: number = 20;

  // 4. Class Binding properties
  isActive: boolean = true;
  hasError: boolean = false;

  // 5. Two-Way Data Binding property
  yourName: string = '';

  // 6. Event Binding method
  handleClick(): void {
    this.clickCount++;
    console.log(`Button clicked ${this.clickCount} times`);
  }
}
