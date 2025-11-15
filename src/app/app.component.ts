import { Component } from '@angular/core';
import { MaintainComponent } from './maintain/maintain.component';

@Component({
  selector: 'app-root',
  imports: [MaintainComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Role-Access-Control';
}
