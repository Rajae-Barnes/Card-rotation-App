import { Component } from '@angular/core';
import { CardBarnesraService } from '../card-barnesra.service';

@Component({
  selector: 'app-ace-barnesra',
  templateUrl: './ace-barnesra.component.html',
  styleUrl: './ace-barnesra.component.css'
})
export class AceBarnesraComponent {
  barnesraTitle = "ACE of Spades";
  barnesraSuit = "Spades";
  barnesraImage = "./assets/images/ace.png";
  barnesraDegree = 60;
  barnesraZero = 0;

  constructor(private cardService: CardBarnesraService ) {}

  barnesraRotate(imageId: any, degree: number) {
    this.cardService.barnesraChanges(imageId, degree);
  }

}
