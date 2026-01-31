import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './shared/components/home/home.component';
import { AboutComponent } from './shared/components/about/about.component';
import { TodosComponent } from './shared/components/todos/todos.component';
import { TodosCmpltComponent } from './shared/components/todos-cmplt/todos-cmplt.component';
import { TodosNCmpltComponent } from './shared/components/todos-ncmplt/todos-ncmplt.component';

const routes: Routes = [
  {
    path : 'home',
    component : HomeComponent
  },
  {
    path : 'about',
    component : AboutComponent
  },
  {
    path : 'todos',
    component : TodosComponent
  },
  {
    path : 'todoCmplt',
    component : TodosCmpltComponent
  },
  {
    path : 'todoNoCmplt',
    component : TodosNCmpltComponent
  },
  {
    path : '',
    component : HomeComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
