import { Component, Input } from '@angular/core';
import { A3Classbarnesra } from '../classbarnesra';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() HFbarnesra!:A3Classbarnesra;


}
