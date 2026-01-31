import { Component, OnInit } from '@angular/core';
import { TodosService } from '../../service/todos.service';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todos-ncmplt',
  templateUrl: './todos-ncmplt.component.html',
  styleUrls: ['./todos-ncmplt.component.scss']
})
export class TodosNCmpltComponent implements OnInit {

  todosArr : Array<Itodo> = []

  constructor(
    private _todoService : TodosService
  ) { }

  ngOnInit(): void {

   
    this._todoService.getTodoNCmplt()
      .subscribe({
        next : data => {
          this.todosArr = data
        },
        error : err => {
          console.log(err);
          
        }
      })
   
   
   
   
   
   
   
   
   
   
   
    // this._todoService.getNoCmplted()
    //   .subscribe({
    //     next : data => {
    //       this.todosArr = data
    //     }
    //   })






  //   this._todoService.getNCmplt()
  //     .subscribe({
  //       next : data => {
  //         this.todosArr = data
  //       },
  //       error : err => {
  //         console.log(err);
  //       }
  //     })
  }

}
