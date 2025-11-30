import { AbstractControl } from "@angular/forms";
import { FormControl } from '@angular/forms';

export function formValidation(control: AbstractControl | null, error: { [key: string]: string }): string | null {
    if (!control.touched || control.valid) return null;

    for (const errorKey of Object.keys(control.errors || {})) {
        if (error[errorKey]) {
            return error[errorKey]
        }
    }

    return null;
}

export function isValidEmail(email: string): boolean {
  // A simple regex for email validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;

  return emailRegex.test(email);
}

export function emailValidator(control: FormControl): { [key: string]: any } | null {
  const email = control.value;
  if (email && !isValidEmail(email)) {
    return { 'invalidEmail': true };
  }
  return null;
}

export function isValidPassword(password: string): boolean {
  return password && password.length >= 8;
}
