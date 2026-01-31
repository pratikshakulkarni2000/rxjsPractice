import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { TodosComponent } from './shared/components/todos/todos.component';
import { TodosCmpltComponent } from './shared/components/todos-cmplt/todos-cmplt.component';
import { TodosNCmpltComponent } from './shared/components/todos-ncmplt/todos-ncmplt.component';
import { AboutComponent } from './shared/components/about/about.component';
import { HomeComponent } from './shared/components/home/home.component';
import { HttpClientModule } from '@angular/common/http';
import { TodoDashboardComponent } from './shared/todoCrud/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/todoCrud/todo-dashboard/todo-form/todo-form.component';
import { TodoListComponent } from './shared/todoCrud/todo-dashboard/todo-list/todo-list.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { GetConfirmComponent } from './shared/todoCrud/get-confirm/get-confirm.component';
import { CarDashboardComponent } from './shared/carCrud/car-dashboard/car-dashboard.component';
import { CarFormComponent } from './shared/carCrud/car-dashboard/car-form/car-form.component';
import { CarListComponent } from './shared/carCrud/car-dashboard/car-list/car-list.component';
import { BrandsDashboeardComponent } from './shared/brandsCrud/brands-dashboeard/brands-dashboeard.component';
import { BrandsListComponent } from './shared/brandsCrud/brands-dashboeard/brands-list/brands-list.component';
import { BrandsFormComponent } from './shared/brandsCrud/brands-dashboeard/brands-form/brands-form.component';
import { ColorsDashboardComponent } from './shared/colorsCrud/colors-dashboard/colors-dashboard.component';
import { ColorsFormComponent } from './shared/colorsCrud/colors-dashboard/colors-form/colors-form.component';
import { ColorsListComponent } from './shared/colorsCrud/colors-dashboard/colors-list/colors-list.component';
import { StudentDashboardComponent } from './shared/studentCrud/student-dashboard/student-dashboard.component';
import { StudentFormComponent } from './shared/studentCrud/student-dashboard/student-form/student-form.component';
import { StudentListComponent } from './shared/studentCrud/student-dashboard/student-list/student-list.component';
import { ObserversModule } from "@angular/cdk/observers";

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    TodosComponent,
    TodosCmpltComponent,
    TodosNCmpltComponent,
    AboutComponent,
    HomeComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    GetConfirmComponent,
    CarDashboardComponent,
    CarFormComponent,
    CarListComponent,
    BrandsDashboeardComponent,
    BrandsListComponent,
    BrandsFormComponent,
    ColorsDashboardComponent,
    ColorsFormComponent,
    ColorsListComponent,
    StudentDashboardComponent,
    StudentFormComponent,
    StudentListComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatDialogModule,
    FormsModule,
    ObserversModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
