import { EventEmitter, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class clientService {

  usernameEmitter = new EventEmitter<string>();

}
