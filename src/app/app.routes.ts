import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'

    },
    {
        path:'signup',
        pathMatch:'full',
        loadComponent() {
            return import('./pages/signup/signup').then(m=> m.Signup);
        },
    },
    {
        path:'login',
        pathMatch:'full',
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
                path:'',redirectTo:'dashboard',
                pathMatch:'full'
            },{
                path:'dashboard',
                loadComponent() {
                    return import('./pages/dashboard/dashboard').then(m=>m.Dashboard)
                },
                children:[{
                    path:'',redirectTo:'items',
                    pathMatch:'full'
                },{
                    path:'items',
                    loadComponent() {
                        return import('./components/itemlist/itemlist').then(m=>m.Itemlist);
                    },
                },{
                    path:'additem',
                    loadComponent() {
                        return import('./components/additem/additem').then(m=>m.Additem);
                    },
                },{
                    path:'updateitem/:id',
                    loadComponent() {
                        return import('./components/updateitem/updateitem').then(m=>m.Updateitem);
                    }
                }

            ]
            }
        ]
    }
];
