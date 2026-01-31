import { Component, Input, OnInit } from '@angular/core';
import { Iclr } from '../../models/colors';
import { ColorsService } from '../../service/colors.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-colors-list',
  templateUrl: './colors-list.component.html',
  styleUrls: ['./colors-list.component.scss']
})
export class ColorsListComponent implements OnInit {

  @Input() data !: Iclr[]

  trackById(index:number, l : Iclr){
    return l.id
  }

  constructor(
    private _clrService : ColorsService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit(clr : Iclr){
    console.log(clr);
    this._clrService.setEditClr(clr)
  }

  onRemove(id : string){
    let matConfig = new MatDialogConfig()
    matConfig.width = "500px"
    matConfig.data = `Are you sure to remove this color with id ${id}`

    let matConfigRef = this._dialog.open(GetConfirmComponent,matConfig)
    matConfigRef.afterClosed().subscribe(flag => {
      if(flag){
        this._clrService.removeClr(id).subscribe({
          next : data => {
            console.log(data);
            
          },error : err=> {
            console.log(err);
            
          }
        })
      }
    })
  }

}
