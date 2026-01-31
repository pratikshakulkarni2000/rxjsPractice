import { Component, Input, OnInit } from '@angular/core';
import { Ibrand } from '../../models/brands';
import { BrandsService } from '../../service/brands.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';

@Component({
  selector: 'app-brands-list',
  templateUrl: './brands-list.component.html',
  styleUrls: ['./brands-list.component.scss']
})
export class BrandsListComponent implements OnInit {

  @Input() data !: Ibrand[]

  trackById (index :number,s : Ibrand){
    return s.id
  }

  constructor(
    private _service : BrandsService,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onEdit(e : Ibrand){
    this._service.setEdit(e)
  }

  onRemove(id : string){
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this brand?`
    matConfig.width = "500px"

    let matRef =this._dialog.open(GetConfirmComponent,matConfig)
    matRef.disableClose = true
    matRef.afterClosed().subscribe(res => {
      if(res){
        this._service.remove(id).subscribe(res => {
          console.log(res);
          
        })
      }
    })
  }

}
