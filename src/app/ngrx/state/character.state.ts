import { CharacterModel } from '../../models/character.model';

export interface CharacterState {
  characters: CharacterModel[];
  selectedCharacter?: CharacterModel;
  isLoading: boolean;
  error: any;
}

export const initialState: CharacterState = {
  characters: [],
  selectedCharacter: undefined,
  isLoading: false,
  error: null
};
