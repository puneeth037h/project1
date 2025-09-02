import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',

    },
    {
        path:'login',
        loadComponent() {
            return import('./pages/login/login').then(m=>m.Login);
        },
    },{
        path:'home',
        loadComponent() {
            return import('./pages/home/home').then(m=>m.Home);
        },
        children:[
            {
                path:'dashboard',
            }
        ]
    }
];
