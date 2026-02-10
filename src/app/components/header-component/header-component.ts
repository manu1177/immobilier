import { Component, Input } from '@angular/core';
import { MenuComponent } from '../menu-component/menu-component';

@Component({
  selector: 'app-header-component',
  imports: [MenuComponent],
  templateUrl: './header-component.html',
  styleUrl: './header-component.scss',
})
export class HeaderComponent {
  @Input() recherches: any;
  @Input() villes: any;


}
