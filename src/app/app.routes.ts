import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './product/product';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Sp } from './sp/sp';

export const routes: Routes = [
    
    {
        path:'',component:Home
    },
    {
        path:'product',component:Products
    },
    {
        path:'About',component:About
    },
    {
        path:'Contact',component:Contact
    },
    {
        path:'product/:id',component:Sp
    }
];
