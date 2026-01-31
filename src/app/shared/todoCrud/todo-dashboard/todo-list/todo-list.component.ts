import { Component, Input, OnInit } from '@angular/core';
import { Ito } from '../../models/todocrud';
import { TodoCrudService } from '../../service/todo-crud.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() data !: Ito[]

  constructor(
    private _todoService : TodoCrudService,
    private _dialog : MatDialog
  ) { }

  trackById(index:number , o : Ito){
    return o.id
  }

  ngOnInit(): void {
  }

  onEditTodo(t:Ito){
    console.log(t);
    this._todoService.setEditTodo(t)
  }

  onRemoveTodo(id:string){

    let matConfig = new MatDialogConfig()
    matConfig.width = "600px",
    matConfig.data = `Are you sure to remove this todoitem with id ${id}`

    let matdialogRef = this._dialog.open(GetConfirmComponent,matConfig)
    matdialogRef.afterClosed().subscribe(flag => {
      if(flag){
        console.log(id);
        this._todoService.removeTodo(id)
        .subscribe(data => {
          console.log(data);
        })
      }
    })

   
  }

}
