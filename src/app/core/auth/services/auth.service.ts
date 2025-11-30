import { environment } from 'src/environments/environment';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../../../core/auth/models/user.model';
import { IAuthResponse } from '../../../core/auth/models/auth-response.model';
import { Store } from '@ngrx/store';
import { AppSharedState } from 'src/app/state/app.state';
import { logout } from '../state/auth.actions';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  timer: any;

  constructor(private http: HttpClient, private store: Store<AppSharedState>) { }

  login(email: string, password: string): Observable<IAuthResponse> {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${environment.firebaseConfig.apiKey}`;
    const body = { email, password, returnSecureToken: true };

    return this.http.post<IAuthResponse>(url, body);
  }

  signup(email: string, password: string): Observable<IAuthResponse> {
    const url = `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${environment.firebaseConfig.apiKey}`;
    const body = { email, password, returnSecureToken: true };

    return this.http.post<IAuthResponse>(url, body);
  }

  getErrorMessage(errorRes: HttpErrorResponse): string {
    let message = 'An unknown error has occured.';
    if (!errorRes.error || !errorRes.error.error) return message;

    switch (errorRes.error.error.message) {
      case 'INVALID_LOGIN_CREDENTIALS':
        message = 'The email or Password is incorrect';
        break;
      case 'EMAIL_NOT_FOUND':
        message = 'This email does not exist.';
        break;
      case 'INVALID_PASSWORD':
        message = 'This password is not correct.';
        break;
      case 'USER_DISABLED':
        message = 'This user has been disabled.';
        break;
      case 'EMAIL_EXISTS':
        message = 'A User with the given email already exists.';
        break;
      default:
        message = errorRes.error.error.message
    }

    return message;
  }

  formatUserData(response: any) {
    const expirationTimestamp = Date.now() + (+response.expiresIn * 1000)
    const formattedUser: IUser = {
      accessToken: response.idToken,
      email: response.email,
      expiresAt: expirationTimestamp,
      userId: response.localId
    }

    return formattedUser;
  }

  saveUserLocalStorage(user: IUser) {
    try {
      localStorage.setItem("user", JSON.stringify(user));
      this.autoLogout(user);
    } catch (error) {
      console.log('Error happend when saving user data into local storage', error);

    }
  }

  getUserLocalStorage() {
    try {
      const data = localStorage.getItem('user');
      if (!data) return null;

      const user: IUser = JSON.parse(data);
      if (user.expiresAt <= Date.now()) {
        localStorage.removeItem('user');
        return null;
      }

      return user
    } catch (error) {
      localStorage.removeItem('user');
      return null;
    }
  }

  logout() {
    localStorage.removeItem('user');
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  autoLogout(user: IUser) {
    const interval = user.expiresAt - Date.now();
    setTimeout(() => {
      this.timer = this.store.dispatch(logout());
    }, interval);
  }
}
