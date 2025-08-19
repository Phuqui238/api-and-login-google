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
import {MatButton, MatIconButton} from '@angular/material/button';
import {ProductsService} from '../../services/products/products.service';
import {ProductModel} from '../../models/product.model';
import {ProductState} from '../../ngrx/state/product.state';
import * as ProductActions from '../../ngrx/actions/product.actions';
import {FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {AuthService} from '../../services/auth/auth.service';
import {AuthState} from '../../ngrx/state/auth.state';
import {MatFormField, MatHint, MatInput, MatLabel} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';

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
    MatFormField,
    MatFormField,
    MatInput,
    MatFormField,
    MatHint,
    ReactiveFormsModule,
    MatLabel,
    MatCardImage,
    MatIcon,
    MatIconButton,


  ],
  styleUrls: ['./home.component.scss']
})



export class HomeComponent implements OnInit, OnDestroy {
  subscriptions: Subscription[] = [];
  charactersList$!: Observable<CharacterModel[]>;
  isLoading$!: Observable<boolean>;
  idToken$ !: Observable<string>;
  productsList$ !: Observable<ProductModel[]>;
  idToken: string = '';

  constructor(
    private router: Router,
    private productService: ProductsService,
    private auth: AuthService,
    private store: Store<{
      character: CharacterState
      auth: AuthState,
      product: ProductState
    }>
  ) {

    // this.charactersList$ = this.store.select('character', 'characters');
    // this.isLoading$ = this.store.select('character', 'isLoading');
    // this.getCharacter();

    this.idToken$ = this.store.select('auth', 'idToken')
    // this.getCharacter()

    this.productsList$ = this.store.select('product', 'productList');
    // this.getAllProducts();

  }


  productForm = new FormGroup({
    id: new FormControl(''),
    name: new FormControl(''),
    price: new FormControl(0),
    description: new FormControl(''),
    image: new FormControl('')
  });

  addProduct(){
    if (this.productForm.valid) {
      const newProduct: ProductModel = {
        id: this.productForm.value.id || '',
        name: this.productForm.value.name || '',
        price: this.productForm.value.price || 0,
        description: this.productForm.value.description || '',
        image: this.productForm.value.image || ''
      };
      console.log(newProduct);
      this.store.dispatch(ProductActions.createProduct({product: newProduct}));
      this.productForm.reset();
    }else {
      console.error('Form is invalid');
    }
  }

  ngOnInit(): void {
    this.subscriptions.push(
      // this.charactersList$.subscribe(characters => {
      //   console.log(characters);
      // })


    this.idToken$.subscribe((idToken:string) => {
      if (idToken) {
        this.idToken = idToken
      }
    }),


    this.productsList$.subscribe((products: ProductModel[]) => {
      if (products.length > 0) {
        console.log(products);
      } else {
        console.log('No products found');
      }
    })
  )
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(subscription => subscription.unsubscribe());
  }


  // getAllProducts() {
  //   if (this.idToken) {
  //     this.store.dispatch(ProductActions.getAllProducts({ idToken: this.idToken }));
  //   } else {
  //     console.error('Missing idToken!');
  //   }
  //
  // }


  navigateToDetail(id: string) {
    this.router.navigate(['/detail', id]);
  }
}
