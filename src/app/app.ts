import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductCard } from './product-card/product-card';
import { Tasks } from "./tasks/tasks";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductCard, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
