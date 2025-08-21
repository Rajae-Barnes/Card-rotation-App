import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CardBarnesraService {

  constructor() { }
  barnesraChanges(cardID :any, degrees: number){
    document.getElementById(cardID)!.style.transform = `rotate(${degrees}deg)`;
    document.getElementById(cardID)!.style.transitionDuration = '3s';
  }
  
}
