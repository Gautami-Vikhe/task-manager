import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Tasks } from './tasks/tasks';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'tasks',component:Tasks},
    {
        path:'tasks/:id',
        loadComponent: () =>import('./task-detail/task-detail').then(m=>m.TaskDetail),
        canActivate:[authGuard]
    },

];
