import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  name: string = '';
  email: string = '';

  submitForm(form: NgForm) {
    if (form.valid) {
      console.log('Name:', this.name);
      console.log('Email:', this.email);
    }
  }


}


