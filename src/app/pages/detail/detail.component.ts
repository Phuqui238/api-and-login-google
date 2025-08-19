import { Component, OnDestroy, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { CharacterState } from '../../ngrx/state/character.state';
import { CharacterModel } from '../../models/character.model';
import * as CharacterActions from '../../ngrx/actions/character.actions';
import {
  MatCard, MatCardActions,
  MatCardContent,
  MatCardHeader,
  MatCardImage,
  MatCardSubtitle,
  MatCardTitle
} from '@angular/material/card';
import {ProductModel} from '../../models/product.model';
import {ProductState} from '../../ngrx/state/product.state';
import {AuthState} from '../../ngrx/state/auth.state';
import * as ProductActions from '../../ngrx/actions/product.actions';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-detail',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardImage,
    MatCardActions,
    MatButton
  ],
  templateUrl: './detail.component.html',
  styleUrls: ['./detail.component.scss']
})
export class DetailComponent implements OnInit, OnDestroy {

  characterDetail$!: Observable<CharacterModel | undefined>;
  isLoadingCharacterDetail$!: Observable<boolean>;
  subscriptions: Subscription[] = [];
  productDetail$ !: Observable<ProductModel>;
  idToken$ !: Observable<string>;
  idToken!: string;
  productId: string = '';


  constructor(
    private activatedRoute: ActivatedRoute,
    private store: Store<{
      character: CharacterState,
      product: ProductState
      auth: AuthState
    }>
  ) {
    let {id} = this.activatedRoute.snapshot.params;
    this.productId = id;

    // let id = Number(this.activatedRoute.snapshot.params['id']);
    // console.log(id);

    this.characterDetail$ = this.store.select('character', 'selectedCharacter');
    this.isLoadingCharacterDetail$ = this.store.select('character', 'isLoading');
    this.productDetail$ = this.store.select('product', 'productDetail');
    this.idToken$ = this.store.select('auth', 'idToken');

    // this.store.dispatch(CharacterActions.loadCharacterById({ id }));
  }

  ngOnInit() {
    this.subscriptions.push(
      // this.characterDetail$.subscribe(character => {
      //   console.log(character);
      // }),

      this.productDetail$.subscribe((product:ProductModel) =>{
        if(product.id){
          console.log(product);
        }
      }),
      this.idToken$.subscribe((idToken:string) =>{
        if (idToken){
          this.idToken = idToken;
          this.store.dispatch(ProductActions.getProductDetail({productId:this.productId,idToken:this.idToken }))
        }

      })
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }
}
