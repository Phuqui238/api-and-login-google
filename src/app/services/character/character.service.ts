import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable} from 'rxjs';
import { CharacterModel } from '../../models/character.model';

@Injectable({ providedIn: 'root' })
export class CharacterService {

  constructor(private http: HttpClient) { }

  getAllCharacters(): Observable<CharacterModel[]> {
    return this.http.get<CharacterModel[]>('https://api.api-onepiece.com/v2/characters/en');
  }


  getCharacterById(id: number): Observable<CharacterModel> {
    return this.http.get<CharacterModel>(`https://api.api-onepiece.com/v2/characters/en/${id}`);
  }
}
