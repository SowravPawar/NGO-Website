import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Volunteer } from './volunteer/volunteer';

export const routes: Routes = [
    {path:'', component: Home},
    {path:'home', component: Home},
    {path: 'about', component: About},
    {path: 'volunteer', component: Volunteer}
];
