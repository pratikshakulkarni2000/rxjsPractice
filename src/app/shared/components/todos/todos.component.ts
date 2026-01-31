import { Component, OnInit } from '@angular/core';
import { TodosService } from '../../service/todos.service';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todos',
  templateUrl: './todos.component.html',
  styleUrls: ['./todos.component.scss']
})
export class TodosComponent implements OnInit {

  constructor(
    private _todoService : TodosService
  ) { }

// todosArr : Array<Itodo> = []
todoArr !: Array<Itodo>

  ngOnInit(): void {

    
    this._todoService.getTodos()
      .subscribe({
        next : data => {
          this.todoArr = data
        }
      })













    // this._todosService.getTodos().subscribe({
    //   next : data => {
    //     this.todosArr = data
    //   },
    //   error : err => {
    //     console.log(err);
    //   }
    // })



















    // this._todosService.getTodoS()
    //   .subscribe({
    //     next : data => {
    //       this.todosArr = data
    //       console.log(data);
          
    //     },
    //     error : err => {
    //       console.log(err);
          
    //     }
    //   })
  }

}
