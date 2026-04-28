import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Details } from './details/details';
import { Error } from './error/error';
import { Login } from './login/login';



export const routes: Routes = [
    {
       path:"",
       redirectTo:'home',
       pathMatch:"full"
    },
    {
        path:"home",
        component:Home
    },
    {
        path:"details",
        component:Details
    },
    {
        path:"**",
        component:Error
    },
    {
         path: 'login', 
         component: Login
    }
    // {
    //      path: '',
    //      component: Products 
    // }
];
