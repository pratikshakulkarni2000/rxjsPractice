import { Component, OnInit } from '@angular/core';
import { TodosService } from '../../service/todos.service';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todos-cmplt',
  templateUrl: './todos-cmplt.component.html',
  styleUrls: ['./todos-cmplt.component.scss']
})
export class TodosCmpltComponent implements OnInit {

  // todosData : Array<Itodo> = []
  todosArr !: Array<Itodo>

  constructor(
    private _todoService : TodosService
  ) { }

  ngOnInit(): void {

   this._todoService.getTodoCmplt()
      .subscribe({
        next : data => {
          this.todosArr = data
        },
        error : err => {
          console.log(err);
          
        }
      })
   
   
   
   
   
   
   
   
   
   
   
    // this._todoService.getCmpltedTodos().subscribe({
    //   next : data => {
    //     this.todosData = data
    //   },
    //   error : err => {
    //     console.log(err);
    //   }
    // })














  //   this._todoService.getCompleteTodo()
  //     .subscribe({
  //       next : data => {
  //         this.todosData = data
  //       },
  //       error : err => {
  //         console.log(err);
          
  //       }
  //     })
  }

}
