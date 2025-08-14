import { createAction, props } from '@ngrx/store';
import { CharacterModel } from '../../models/character.model';


export const loadCharacters = createAction(
  '[Characters] Load All');

export const loadCharactersSuccess = createAction(
  '[Characters] Load All Success', props<{ characters: CharacterModel[] }>());

export const loadCharactersFailure = createAction(
  '[Characters] Load All Failure', props<{ error: any }>());


export const loadCharacterById = createAction(
  '[Characters] Load By Id', props<{ id: number }>());


export const loadCharacterByIdSuccess = createAction(
  '[Characters] Load By Id Success', props<{ character: CharacterModel }>());


export const loadCharacterByIdFailure = createAction(
  '[Characters] Load By Id Failure', props<{ error: any }>());
