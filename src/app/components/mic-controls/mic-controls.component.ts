import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-mic-controls',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './mic-controls.component.html',
  styleUrl: './mic-controls.component.css'
})
export class MicControlsComponent {

}
