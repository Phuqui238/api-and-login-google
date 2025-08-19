import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { characterReducer } from './ngrx/reducer/character.reducer';
import * as characterEffects from './ngrx/effects/character.effects';
import { provideHttpClient } from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import {Auth, getAuth, provideAuth} from '@angular/fire/auth';
import {authReducer} from './ngrx/reducer/auth.reducer';
import * as authEffects from './ngrx/effects/auth.effects';
import {productReducer} from './ngrx/reducer/product.reducer';
import * as productEffects from './ngrx/effects/product.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      character: characterReducer,
      auth: authReducer,
      product: productReducer
    }),
    provideEffects(
      characterEffects,
      authEffects,
      productEffects

    ),


    provideFirebaseApp(() => initializeApp(
      {
        projectId: "bt-ve-nha-buoi-11",
        appId: "1:919127806133:web:a880d9aeb5506f2e10eefc",
        storageBucket: "bt-ve-nha-buoi-11.firebasestorage.app",
        apiKey: "AIzaSyDDuT9RUNp7oJiWExLv_IjMOOCjmttpmMk",
        authDomain: "bt-ve-nha-buoi-11.firebaseapp.com",
        messagingSenderId: "919127806133"
      })),
    provideAuth(() => getAuth()) ,
  ]
};

