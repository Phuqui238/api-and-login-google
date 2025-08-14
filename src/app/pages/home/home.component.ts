import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import * as CharacterActions from '../../ngrx/actions/character.actions';
import { Observable, Subscription } from 'rxjs';
import { CharacterModel } from '../../models/character.model';
import { Router } from '@angular/router';
import { CharacterState } from '../../ngrx/state/character.state';
import {MatProgressSpinner} from '@angular/material/progress-spinner';
import {AsyncPipe} from '@angular/common';
import {
  MatCard,
  MatCardActions,
  MatCardContent,
  MatCardHeader, MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  imports: [
    MatProgressSpinner,
    AsyncPipe,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatCardImage
  ],
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  subscriptions: Subscription[] = [];
  charactersList$!: Observable<CharacterModel[]>;
  isLoading$!: Observable<boolean>;

  constructor(
    private router: Router,
    private store: Store<{ character: CharacterState}>
  ) {

    this.charactersList$ = this.store.select('character', 'characters');
    this.isLoading$ = this.store.select('character', 'isLoading');
    this.getCharacter();
  }

  ngOnInit(): void {
    this.subscriptions.push(
      this.charactersList$.subscribe(characters => {
        console.log(characters);
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }

  getCharacter() {
    this.store.dispatch(CharacterActions.loadCharacters());
  }

  navigateToDetail(id: number) {
    this.router.navigate(['/detail', id]);
  }
}
