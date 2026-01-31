import { Injectable } from '@angular/core';
import { Ito } from '../models/todocrud';
import { Observable, of, Subject } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class TodoCrudService {

  constructor(
    private _snackbar : SnackbarService
  ) { }

  todos : Array<Ito> = [
    {
      todoItem : 'JS',
      id : '1'
    },
    {
      todoItem : 'Ts',
      id : '2'
    },
    {
      todoItem : 'SASS',
      id : '3'
    }
  ]

  fetchTodos() : Observable<Ito[]> {
    return of(this.todos)
  }

  createTodo(t : Ito){
    this._snackbar.openSnackBar(`TodoItem added successfully !!!`)
    return of(t)
  }

  // edit
  private editTodoSub$ : Subject<Ito> = new Subject<Ito>()

  public editTodoSubObs$ :Observable<Ito> = this.editTodoSub$.asObservable()

  setEditTodo(t:Ito){
    this.editTodoSub$.next(t)
  }

  // update

  updateTodo(updateT : Ito){
    let getIndex = this.todos.findIndex(u => u.id === updateT.id)

    this.todos[getIndex] = updateT

    this._snackbar.openSnackBar(`TodoItem updated successfully !!!`)

    return of(this.todos)
  }

  // remove

  removeTodo(id:string){
    let getIndex =this.todos.findIndex(r => r.id === id)
    this.todos.splice(getIndex,1)
    this._snackbar.openSnackBar(`TodoItem is removed successfully !!!`)
    // return of(todos[])
    return of(this.todos[0])
  }
}
