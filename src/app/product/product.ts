import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Products {
  cards: any[]=[];
  constructor(private api:Api,private cdr:ChangeDetectorRef){}


  ngOnInit(){

    this.api.getProducts().subscribe((res:any)=>{
      this.cards=res;
      this.cdr.detectChanges()
    })
  }
}
