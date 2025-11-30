import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { login } from '../../state/auth.actions';
import { AppSharedState } from 'src/app/state/app.state';

// Import the utility functions
import { formValidation } from 'src/app/shared/utils/validation.utils';
import { IUser } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent {

  loginForm: FormGroup;
  loggedInUser: IUser;

  constructor(private store: Store<AppSharedState>, private authService: AuthService) { }

  ngOnInit(): void {
    this.loginForm = new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required])
    });
  }

  formFieldValidation(controlName:string): string | null {
    const control = this.loginForm.get(controlName);
    const message: { [key: string]: string } = {
      'email': {
        'required': 'Email is a required field.',
        'email': 'Email is not valid.'
      },
      'password': {
        'required': 'Password is a required field.',
      }
    }[controlName] || {};

    return formValidation(control, message);
  }

  onLogin() {
    const { email, password } = this.loginForm.value;
    // this.authService.login(email, password).subscribe((response) => {
    //   this.loggedInUser = response;
    // })
    this.store.dispatch(login({ email, password }));
  }


}


