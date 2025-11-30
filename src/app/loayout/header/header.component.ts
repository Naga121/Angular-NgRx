import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { IUser } from 'src/app/core/auth/models/user.model';
import { logout } from 'src/app/core/auth/state/auth.actions';
import { getLoggedUser } from 'src/app/core/auth/state/auth.selector';
import { AppSharedState } from 'src/app/state/app.state';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  loggedUser$: Observable<IUser>;

  constructor( private store: Store<AppSharedState>){}

  ngOnInit(): void {
    this.loggedUser$ = this.store.select(getLoggedUser);
  }

  onLogoutClicked() {
    this.store.dispatch(logout());
  }
}
