import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { autoLogin, login, loginSuccess, logout, signup, signupSuccess } from "./auth.actions";
import { catchError, exhaustMap, map, mergeMap, of, tap } from "rxjs";
import { AuthService } from "../services/auth.service";
import { Router } from "@angular/router";
import { setError, setLoading } from "src/app/shared/state/shared.action";

@Injectable()
export class AuthEffects {

    constructor(private store: Store, private actions$: Actions, private authService: AuthService, private router: Router) { }


    login$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(login),
            exhaustMap((action) => {
                this.store.dispatch(setLoading({ value: true }));
                return this.authService.login(action.email, action.password).pipe(
                    map((res) => {
                        this.store.dispatch(setLoading({ value: false }));
                        const user = this.authService.formatUserData(res);
                        this.authService.saveUserLocalStorage(user);
                        return loginSuccess({ user: user, redirect: true })
                    }),
                    catchError((error) => {
                        this.store.dispatch(setLoading({ value: false }));
                        const errorMsg = this.authService.getErrorMessage(error);
                        return of(setError({ message: errorMsg }));
                    }),
                )
            }),
        );
    });

    signup$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(signup),
            exhaustMap((action) => {
                this.store.dispatch(setLoading({ value: true }));
                return this.authService.signup(action.email, action.password).pipe(
                    map((res) => {
                        this.store.dispatch(setLoading({ value: false }));
                        const user = this.authService.formatUserData(res);
                        this.authService.saveUserLocalStorage(user);
                        return signupSuccess({ user: user, redirect: true })
                    }),
                    catchError((error) => {
                        this.store.dispatch(setLoading({ value: false }));
                        const errorMsg = this.authService.getErrorMessage(error);
                        return of(setError({ message: errorMsg }));
                    }),
                )
            }),
        );
    });

    redirect$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(...[loginSuccess, signupSuccess]),
            tap((action) => {
                if (action.redirect) {
                    this.router.navigate(['/home']);
                }
            })
        )
    }, { dispatch: false });


    autoLogin$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(autoLogin),
            mergeMap(() => {
                const user = this.authService.getUserLocalStorage();
                return of(signupSuccess({ user: user, redirect: false }))
            }),
        )
    })

    logout$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(logout),
            map(() => {
                this.authService.logout();
                this.router.navigate(['/auth'])
            })
        )
    }, { dispatch: false });


}