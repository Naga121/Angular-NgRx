
import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot, } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs';
import { getLoggedUser } from 'src/app/core/auth/state/auth.selector';


export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
    const store: Store = inject(Store);
    const router = inject(Router);
    return store.select(getLoggedUser).pipe(
        map((user) => {
            if (!user) {
                return router.createUrlTree(['auth'])
            } else {
                return true
            }
        }),
    )
};