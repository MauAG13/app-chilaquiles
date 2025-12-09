import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule], // <--- Importante para que los botones funcionen
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home { }