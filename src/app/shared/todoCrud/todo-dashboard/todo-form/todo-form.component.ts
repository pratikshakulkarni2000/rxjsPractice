import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { TodoCrudService } from '../../service/todo-crud.service';
import { UuidService } from '../../service/uuid.service';
import { Ito } from '../../models/todocrud';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  @ViewChild('todoform') todoform !: NgForm
  @Output() emitAddTodo : EventEmitter<Ito> = new EventEmitter<Ito>()
  isInEditMode : boolean = false
  editId !: string

  constructor(
    private _todoservice : TodoCrudService,
    private _uuid : UuidService
  ) { }

  ngOnInit(): void {
    this. patchValue()
  }

  patchValue(){
     this._todoservice.editTodoSubObs$.subscribe(res => {
      if(res){
        this.todoform.form.patchValue(res);
        this.isInEditMode = true
        this.editId = res.id
      }
    })
  }

  onUpdateTodo(){
    if(this.todoform.valid){
      let obj : Ito = {
        ...this.todoform.value,
        id : this.editId
      }
      console.log(obj);

      this._todoservice.updateTodo(obj)
        .subscribe({
          next : data => {
            console.log(data);
          },
          error : err => {
            console.log(err);
            
          }
        })

        this.isInEditMode = false
        this.todoform.reset()
    }
  }

  onSubmit(){
    if(this.todoform.valid){
      let obj : Ito = {
        ...this.todoform.value,
        id : this._uuid.uuid()
      }
      console.log(obj);
      this._todoservice.createTodo(obj).subscribe({
        next : data => {
          console.log(data);
          this.emitAddTodo.emit(data)
          
        },
        error : err => {
          console.log(err);
          
        }
      })

      this.todoform.reset()   //write in service
      
    }
  }

}
