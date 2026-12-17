import { ChangeDetectorRef, Component } from '@angular/core';
import { Api } from '../api';
import { ActivatedRoute } from '@angular/router';
@Component({
  imports: [],
  selector: 'app-sp',
  styleUrl: './sp.css',
  templateUrl: './sp.html',
})
export class Sp {
  product:any;
  id:any;
  constructor(private api_services:Api,private cdr:ChangeDetectorRef,private ar:ActivatedRoute){}
        ngOnInit(){
            this.id=this.ar.snapshot.params['id']
            this.api_services.getProductsId(this.id).subscribe((res:any)=>{
              this.product=res
              this.cdr.detectChanges()
            })
        }
  }

