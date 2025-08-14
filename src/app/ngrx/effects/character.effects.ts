import { Actions, createEffect, ofType } from '@ngrx/effects';
import { inject } from '@angular/core';
import { CharacterService } from '../../services/character/character.service';
import * as CharacterActions from '../actions/character.actions';
import { catchError, map, of, switchMap } from 'rxjs';


export const characterEffects = createEffect(
  (actions$ = inject(Actions), characterService = inject(CharacterService)) => {
    return actions$.pipe(
      ofType(CharacterActions.loadCharacters),
      switchMap(() =>
        characterService.getAllCharacters().pipe(
          map((characters) =>
            CharacterActions.loadCharactersSuccess({ characters })
          ),
          catchError((error) =>
            of(CharacterActions.loadCharactersFailure({ error }))
          )
        )
      )
    );
  },
  { functional: true }
);


export const characterByIdEffects = createEffect(
  (actions$ = inject(Actions), characterService = inject(CharacterService)) => {
    return actions$.pipe(
      ofType(CharacterActions.loadCharacterById),
      switchMap((action) =>
        characterService.getCharacterById(action.id).pipe(
          map((character) =>
            CharacterActions.loadCharacterByIdSuccess({ character })
          ),
          catchError((error) =>
            of(CharacterActions.loadCharacterByIdFailure({ error }))
          )
        )
      )
    );
  },
  { functional: true }
);
