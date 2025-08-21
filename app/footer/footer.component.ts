import { Component, Input } from '@angular/core';
import { A3Classbarnesra } from '../classbarnesra';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  @Input() HFbarnesra!:A3Classbarnesra;

}
