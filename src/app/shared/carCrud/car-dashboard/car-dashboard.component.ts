import { Component, OnInit } from '@angular/core';
import { Icars } from '../models/cars';
import { CarsService } from '../service/cars.service';

@Component({
  selector: 'app-car-dashboard',
  templateUrl: './car-dashboard.component.html',
  styleUrls: ['./car-dashboard.component.scss']
})
export class CarDashboardComponent implements OnInit {
  
  carsArr : Array<Icars> = []
  
  constructor(
    private _carService : CarsService
  ) { }

  ngOnInit(): void {

    this._carService.fetchCars()
      .subscribe({
        next : data => {
          this.carsArr = data
        },
        error : err => {
          console.log(err)
        }
      })
  }

  getCarsData(c : Icars){
    this.carsArr.push(c)
  }


}
