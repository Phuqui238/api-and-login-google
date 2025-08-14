import {Fruit} from './fruit.model';
import {Crew} from './crew.model';

export interface CharacterModel {
  id: number;
  name: string;
  size: string;
  age: string;
  bounty: string;
  crew?: Crew;
  fruit?: Fruit;
  job: string;
  status: string;
}
