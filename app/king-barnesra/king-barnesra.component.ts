import { Component } from '@angular/core';
import { CardBarnesraService } from '../card-barnesra.service';
@Component({
  selector: 'app-king-barnesra',
  templateUrl: './king-barnesra.component.html',
  styleUrl: './king-barnesra.component.css'
})
export class KingBarnesraComponent {
  barnesraTitle="KING of Diamonds";
  barnesraSuit="Diamonds";
  barnesraImage="./assets/images/king.png"; // Update with the actual image path
  barnesraDegree=120;
  barnesraZero=0;

  constructor(private cardService: CardBarnesraService ) {}

  barnesraRotate(imageId: any, degree: number) {
    this.cardService.barnesraChanges(imageId, degree);
  }

}
