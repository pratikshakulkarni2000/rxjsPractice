import { Component, Input, OnInit } from '@angular/core';
import { Icars } from '../../models/cars';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from 'src/app/shared/todoCrud/get-confirm/get-confirm.component';
import { CarsService } from '../../service/cars.service';

@Component({
  selector: 'app-car-list',
  templateUrl: './car-list.component.html',
  styleUrls: ['./car-list.component.scss']
})
export class CarListComponent implements OnInit {

  @Input() data !: Icars[]

  trackById (index : number, c : Icars){
    return c.id
  }

  constructor(
    private _dialog : MatDialog,
    private _carService : CarsService
  ) { }

  ngOnInit(): void {
  }

  onRemove(id : string){
    console.log(id);
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you sure to remove this car name !!!`
    matConfig.width = "500px"

    let matRef = this._dialog.open(GetConfirmComponent,matConfig)
    matRef.afterClosed().subscribe(flag => {
      if(flag){
        this._carService.removeCars(id).subscribe({
          next : data => {
            console.log(data);
          },
          error : err => {
            console.log(err);
            
          }
        })
      }
    })
  }

  onEdit(e : Icars){
    this._carService.setEditCar(e)
  }

}
