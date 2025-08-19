import {Actions, createEffect, ofType} from '@ngrx/effects';
import {inject} from '@angular/core';
import {AuthService} from '../../services/auth/auth.service';
import * as AuthActions from '../actions/auth.actions';
import {catchError, from, map, of, switchMap, tap} from 'rxjs';
import {idToken} from '@angular/fire/auth';
import {Router} from '@angular/router';


export const authEffects = createEffect(
  (actions$ = inject(Actions), authService = inject(AuthService)) => {
    return actions$.pipe(
      ofType(AuthActions.login),
      switchMap(() =>
      from(authService.login()).pipe(
        map(() =>{
          return AuthActions.loginSuccess()
        }),
        catchError((error: any) => of(AuthActions.loginFailure({error: error.message}))
        )
      )
      )
    )

  },
  { functional: true }

)


export const logoutEffects = createEffect(
  (actions$ = inject(Actions), authService = inject(AuthService)) => {
    return actions$.pipe(
      ofType(AuthActions.logout),
      switchMap(() =>
        from(authService.logout()).pipe(
          map(() => AuthActions.logoutSuccess()),
          catchError((error: any) => of(AuthActions.logoutFailure({error: error.message})))
        )
      )
    )
  },
  { functional: true }
);


export const loginRedirectEffect = createEffect(
  (actions$ = inject(Actions), router = inject(Router)) => {
    return actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(() => {
        router.navigate(['/home']);
      })
    );
  },
  { functional: true, dispatch: false }
);

