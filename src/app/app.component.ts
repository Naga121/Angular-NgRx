import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppSharedState } from './state/app.state';
import { getError, getIsLoading } from './shared/state/shared.selector';
import { autoLogin } from './core/auth/state/auth.actions';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular-NgRX';

  loader$: Observable<boolean>;
  error$: Observable<string>;

  constructor(private store: Store<AppSharedState>) { }

  ngOnInit(): void {
    this.loader$ = this.store.select(getIsLoading);
    this.error$ = this.store.select(getError);
    this.store.dispatch(autoLogin())
  }

}
