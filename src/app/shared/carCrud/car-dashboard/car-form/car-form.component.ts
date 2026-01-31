import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../service/uuid.service';
import { CarsService } from '../../service/cars.service';
import { Icars } from '../../models/cars';

@Component({
  selector: 'app-car-form',
  templateUrl: './car-form.component.html',
  styleUrls: ['./car-form.component.scss']
})
export class CarFormComponent implements OnInit {

  @ViewChild('carForm') carForm !: NgForm
  @Output() emitNewCars : EventEmitter<Icars> = new EventEmitter<Icars>()
  isInEditMode : boolean = false
  editCars !: string


  constructor(
    private _uuidService : UuidService,
    private _carService : CarsService
  ) { }

  ngOnInit(): void {
    this.patchData()
  }

  onSubmit(){
    if(this.carForm.valid){
      let obj : Icars = {
        ...this.carForm.value,
        id : this._uuidService.uuid()
      }
      console.log(obj);
      
      this._carService.createCars(obj)
        .subscribe({
          next : data => {
            // console.log(data);
            this.emitNewCars.emit(obj)
          },
          error : err => {
            console.log(err);
          }
        })
    }
  }

  patchData(){
    this._carService.editCarsSubObs$.subscribe(res => {
      if(res){
        this.carForm.form.patchValue(res)
        this.isInEditMode = true
        this.editCars = res.id
      }
    })
  }

  onUpdate(){
    if(this.carForm.valid){
      let obj : Icars = {
        ...this.carForm.value,
        id : this.editCars
      }
      console.log(obj);
      this._carService.updateCars(obj).subscribe({
        next : data => {
          console.log(data);
          this.carForm.reset()
          this.isInEditMode = false
        },
        error : err => {
          console.log(err);
        }
      })
    }
  }
}
