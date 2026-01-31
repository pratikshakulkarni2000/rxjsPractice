import { Component, OnInit } from '@angular/core';
import { Ito } from '../models/todocrud';
import { TodoCrudService } from '../service/todo-crud.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todosArr : Array<Ito> = []

  constructor(
    private _todoservice : TodoCrudService
  ) { }

  ngOnInit(): void {
    this._todoservice.fetchTodos().subscribe({
      next : data => {
        this.todosArr = data
      },
      error : err => {
        console.log(err); 
      }
    })
  }


  getTodo( t : Ito){
    this.todosArr.push(t)
  }

}
