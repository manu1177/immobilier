import { Component, Input} from '@angular/core';

@Component({
  selector: 'app-qui-component',
  imports: [],
  templateUrl: './qui-component.html',
  styleUrl: './qui-component.scss',
})
export class QuiComponent {
  @Input() article1: any;


}
