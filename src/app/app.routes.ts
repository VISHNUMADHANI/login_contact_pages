// app.routes.ts
import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { GetInTouch } from './get-in-touch/get-in-touch'; 

export const routes: Routes = [   
    {path:'',component:Login},
  { path: 'get_in_touch', component: GetInTouch },
//   { path: '**', redirectTo: '' }
];
