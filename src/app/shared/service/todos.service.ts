import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Itodo } from '../models/todo';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodosService {

  BASE_URL : string = environment.BASE_URL
  TODOS_URL : string = `${this.BASE_URL}/todos`

  constructor(
    private _httpClient : HttpClient
  ) { }

  getTodos() : Observable<Itodo[]>{
    return this._httpClient.get<Itodo[]>(this.TODOS_URL)
  }

  getTodoCmplt () : Observable<Itodo[]>{
    return this.getTodos().pipe(
     map(arr => {
        return arr.filter(y => y.completed)
      })
    )
  }


  getTodoNCmplt () : Observable<Itodo[]>{
    return this.getTodos().pipe(
      map(o => o.filter(p => !p.completed))
    )
  }

  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  // getTodos() :Observable<Itodo[]>{
  //   return this._httpClient.get<Itodo[]>(this.TODOS_URL)
  // }




  // getCmpltedTodos() : Observable<Itodo[]> {
  //   return this.getTodos().pipe(
  //     map(arr => {
  //       return arr.filter(a => {
  //         return a.completed
  //       })
  //     })
  //   )
  // }


  // getNoCmplted() : Observable<Itodo[]>{
  //   return this.getTodos().pipe(
  //     map(arr => {
  //       return arr.filter(r => !r.completed)
  //     })
  //   )
  // }











//   getTodoS() : Observable<Itodo[]>{
//     return this._httpClient.get<Itodo[]>(this.todos_URL)
//   }

// getCompleteTodo() : Observable<Itodo[]> {
//   return this.getTodoS().pipe(
//     map(arr => {
//       return arr.filter(f => f.completed)
//     })
//   )
// }

// getNCmplt() : Observable<Itodo[]> {
//   return  this.getTodoS().pipe(
//     map(arr => {
//       return arr.filter(p => !p.completed)
//     })
//   )
// }


}
