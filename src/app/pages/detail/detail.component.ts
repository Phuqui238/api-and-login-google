import { Component, OnDestroy, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { CharacterState } from '../../ngrx/state/character.state';
import { CharacterModel } from '../../models/character.model';
import * as CharacterActions from '../../ngrx/actions/character.actions';
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle} from '@angular/material/card';

@Component({
  selector: 'app-detail',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    MatCard,
    MatCardContent
  ],
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit, OnDestroy {

  characterDetail$!: Observable<CharacterModel | undefined>;
  isLoadingCharacterDetail$!: Observable<boolean>;
  subscriptions: Subscription[] = [];


  constructor(
    private activatedRoute: ActivatedRoute,
    private store: Store<{ character: CharacterState }>
  ) {
    let id = Number(this.activatedRoute.snapshot.params['id']);
    console.log(id);

    this.characterDetail$ = this.store.select('character', 'selectedCharacter');
    this.isLoadingCharacterDetail$ = this.store.select('character', 'isLoading');

    this.store.dispatch(CharacterActions.loadCharacterById({ id }));
  }

  ngOnInit() {
    this.subscriptions.push(
      this.characterDetail$.subscribe(character => {
        console.log(character);
      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }
}
