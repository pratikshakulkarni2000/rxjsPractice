import { Injectable } from '@angular/core';
import { Istd } from '../models/std';
import { Observable, of, Subject } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  users :Array<Istd> = [
  {
    id: 'u101',
    fname: 'Rahul',
    lname: 'Sharma',
    email: 'rahul.sharma@gmail.com',
    contact: '9876543210'
  },
  {
    id: 'u102',
    fname: 'Priya',
    lname: 'Patil',
    email: 'priya.patil@gmail.com',
    contact: '9123456780'
  },
  {
    id: 'u103',
    fname: 'Amit',
    lname: 'Verma',
    email: 'amit.verma@gmail.com',
    contact: '9988776655'
  },
  {
    id: 'u104',
    fname: 'Sneha',
    lname: 'Kulkarni',
    email: 'sneha.kulkarni@gmail.com',
    contact: '9090909090'
  },
  {
    id: 'u105',
    fname: 'Neha',
    lname: 'Joshi',
    email: 'neha.joshi@gmail.com',
    contact: '9012345678'
  }
];
  
  constructor(
    private _snackBar : SnackbarService
  ) { }

  fetchData() : Observable<Istd[]> {
    return of(this.users)
  }

  createStd(k : Istd){
    this._snackBar.opensnackbar(`Student information added successfully !!!`)
    return of (k)
  }

  private editStdSub$ : Subject<Istd> = new Subject<Istd>()

  editStdSubObs$ : Observable<Istd> = this.editStdSub$.asObservable()

  setEditStd(o : Istd){
    this.editStdSub$.next(o)
  }

  UpdateStd(up : Istd){
    let get  = this.users.findIndex(u => u.id === up.id)
    this.users[get] = up

    this._snackBar.opensnackbar(`Student information is updated successfully !!!`)

    return of(this.users)
  }

  removeStd(id : string){
    let get = this.users.findIndex(r => r.id === id)
    this.users.splice(get,1)

    this._snackBar.opensnackbar(`The student is removed successfully !!!`)

    return of(this.users[0])
  }

}
