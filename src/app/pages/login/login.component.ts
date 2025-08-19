
import {Component, OnDestroy, OnInit} from '@angular/core';
import {MatButton, MatIconButton} from "@angular/material/button";
import {MatToolbar} from "@angular/material/toolbar";
import {MatIcon} from '@angular/material/icon';
import {AuthService} from '../../services/auth/auth.service';
import {Router} from '@angular/router';
import * as AuthActions from '../../ngrx/actions/auth.actions';
import {Store} from '@ngrx/store';
import {AuthState} from '../../ngrx/state/auth.state';
import {Observable, Subscription} from 'rxjs';
import {MatCardImage} from '@angular/material/card';

@Component({
  selector: 'app-login',
  imports: [
    MatIcon,
    MatButton,
    MatCardImage,

  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit, OnDestroy {
  subscriptions: Subscription[] = [];
  currentUser$! : Observable<any>;
  idToken$!: Observable<string>;


  constructor(
    private authService: AuthService,
    private router: Router,
    private store: Store<{
    auth: AuthState
    }>
  ) {
    this.currentUser$ = this.store.select('auth', 'currentUser');
    this.idToken$ = this.store.select('auth', 'idToken');
  }


  ngOnInit() {
    this.subscriptions.push(
      this.currentUser$.subscribe((user) => {
          if (user) {
            console.log(user);
          }
      }),

      this.idToken$.subscribe((idToken) => {

      })
    )
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());

  }


  loginWithGoogle() {
    this.store.dispatch(AuthActions.login())
  }

  logout() {
    this.store.dispatch(AuthActions.logout())

  }



}
