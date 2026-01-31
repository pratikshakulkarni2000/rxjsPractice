import { Component, Input, OnInit } from '@angular/core';
import { Istd } from '../../models/std';
import { StudentService } from '../../service/student.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from 'src/app/shared/todoCrud/get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  @Input() data !: Array<Istd>

  constructor(
    private _stdService : StudentService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit(e : Istd){
    console.log(e);
    this._stdService.setEditStd(e)
  }

  onRemove(id : string){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this student with id ${id}`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
    matRef.disableClose = true
    matRef.afterClosed().subscribe(res => {
      if(res) {
        console.log(res);
        this._stdService.removeStd(id).subscribe({
          next : data => {
            console.log(data);
          },
          error : err => {
            console.log((err));           
          }
        })
      }
    })
  }

}
