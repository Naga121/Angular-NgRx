import { Component } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";

import { signup } from "../../state/auth.actions";
import { formValidation } from "src/app/shared/utils/validation.utils";
import { AppSharedState } from "src/app/state/app.state";

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  public signupForm: FormGroup;

  constructor(private store: Store<AppSharedState>) { }

  public formFieldValidation(controlName: string): string | null {
    const control = this.signupForm.get(controlName);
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

  public ngOnInit(): void {
    this.signupForm = new FormGroup({
      email: new FormControl(null, [Validators.required, Validators.email]),
      password: new FormControl(null, [Validators.required])
    })
  }

  public onSignup() {
    const {email, password} = this.signupForm.value
    this.store.dispatch(signup({email, password}));
  }
}
