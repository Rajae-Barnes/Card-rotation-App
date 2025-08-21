import { Component } from '@angular/core';
import { CardBarnesraService } from '../card-barnesra.service';
@Component({
  selector: 'app-queen-barnesra',
  templateUrl: './queen-barnesra.component.html',
  styleUrl: './queen-barnesra.component.css'
})
export class QueenBarnesraComponent {
  barnesraTitle="QUEEN of Hearts";
  barnesraSuit="Hearts";
  barnesraImage="./assets/images/queen.png"; // Update with the actual image path
  barnesraDegree=240;
  barnesraZero=0;

  constructor(private cardService: CardBarnesraService ) {}

  barnesraRotate(imageId: any, degree: number) {
    this.cardService.barnesraChanges(imageId, degree);
  }

}
