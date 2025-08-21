import { Component } from '@angular/core';
import { CardBarnesraService } from '../card-barnesra.service';

@Component({
  selector: 'app-jack-barnesra',
  templateUrl: './jack-barnesra.component.html',
  styleUrl: './jack-barnesra.component.css'
})
export class JackBarnesraComponent {
  barnesraTitle="JACK of Clubs";
  barnesraSuit="Clubs";
  barnesraImage="./assets/images/jack.png"; 
  barnesraDegree=280;
  barnesraZero=0;

  constructor(private cardService: CardBarnesraService ) {}

  barnesraRotate(imageId: any, degree: number) {
    this.cardService.barnesraChanges(imageId, degree);
  }

}
