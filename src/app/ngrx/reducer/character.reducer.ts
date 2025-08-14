import { createReducer, on } from '@ngrx/store';
import * as CharacterActions from '../actions/character.actions';
import {initialState } from '../state/character.state';

export const characterReducer = createReducer(
  initialState,


  on(CharacterActions.loadCharacters, (state, { type }) => {
    console.log(type);
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),

  on(CharacterActions.loadCharactersSuccess, (state, { characters, type }) => {
    console.log(type);
    return {
      ...state,
      characters: characters,
      isLoading: false,
      error: null
    };
  }),

  on(CharacterActions.loadCharactersFailure, (state, { error, type }) => {
    console.log(type);
    return {
      ...state,
      isLoading: false,
      error: error
    };
  }),


  on(CharacterActions.loadCharacterById, (state, { type, id }) => {
    console.log(type);
    return {
      ...state,
      isLoading: true,
      error: null
    };
  }),

  on(CharacterActions.loadCharacterByIdSuccess, (state, { character, type }) => {
    console.log(type);
    return {
      ...state,
      selectedCharacter: character,
      isLoading: false,
      error: null
    };
  }),

  on(CharacterActions.loadCharacterByIdFailure, (state, { error, type }) => {
    console.log(type);
    return {
      ...state,
      isLoading: false,
      error: error
    };
  })
);
