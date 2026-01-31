import { Injectable } from '@angular/core';
import { Icars } from '../models/cars';
import { Observable, of, Subject } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class CarsService {

  constructor(
    private _snackbar : SnackbarService
  ) { }

  cars : Array<Icars> = [
    {
      cName : "BMW M5",
      id : '1'
    },
    {
      cName : "Pagani",
      id : '2'
    },
    {
      cName : "Buggati",
      id : '3'
    }
  ]

  fetchCars() : Observable<Icars[]> {
    return of(this.cars)
  }

  createCars(car : Icars){
    this._snackbar.opensnackbar(`Cars added successfully !!!`)
    return of(car)
  }

  removeCars(id : string) : Observable<Icars> {
    let get = this.cars.findIndex(r => r.id === id)
    let cars = this.cars.splice(get,1)
    this._snackbar.opensnackbar(`This car is removed successfully !!!`)

    return of(cars[0])
  }


  private editCarsSub$ : Subject<Icars> = new Subject<Icars>()

  public editCarsSubObs$ : Observable<Icars> = this.editCarsSub$.asObservable()

  setEditCar(c : Icars){
    this.editCarsSub$.next(c)
  }

  updateCars(update : Icars){
    let get = this.cars.findIndex(r => r.id === update.id)

    this.cars[get] = update

    this._snackbar.opensnackbar(`Updated successfully !!!`)

    return of(this.cars)
  }
  
}
