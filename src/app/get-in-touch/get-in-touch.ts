import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-get-in-touch',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './get-in-touch.html',
  styleUrl: './get-in-touch.css',
})
export class GetInTouch {
  get_In_Touch = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    mobile: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{10}$')]),
    email: new FormControl('', [Validators.required, Validators.email]),
    description: new FormControl('',[Validators.required])
  })

  onSubmit() {
    if (this.get_In_Touch.invalid) {
      console.log("Form is invalid. Errors:");
 
      // Loop through each control
      Object.keys(this.get_In_Touch.controls).forEach(key => {
        const controlErrors = this.get_In_Touch.get(key)?.errors;
        if (controlErrors) {
          console.log(key, controlErrors);
        }
      });
    } else {
      console.log("Form submitted successfully:", this.get_In_Touch.value);
    }
  }
 
}