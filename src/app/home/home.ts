import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { Accrdn } from '../accrdn/accrdn';

@Component({
  imports: [Carousel, Accrdn],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
