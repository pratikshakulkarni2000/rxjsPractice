import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Iclr } from '../models/colors';
import { Observable, of, Subject } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class ColorsService {

  colors : Array<Iclr> = [
    {
      cName : 'Magenta Pink',
      id : '1'
    },
    {
      cName : "Powdered Pink",
      id : '2'
    },
    {
      cName : 'Neon pink',
      id : '3'
    }
  ]

  constructor(
    private _snackBar : SnackbarService,
  ) { }


  fetchAllData () : Observable<Iclr[]> {
    return of(this.colors)
  }

  createClr (clr : Iclr){
    this._snackBar.opensnackBar(`Color is added successfully !!!`)
    return of(clr)
  }

  private editClrSub$ : Subject<Iclr> = new Subject<Iclr>()

  public editClrSubObs$ : Observable<Iclr> = this.editClrSub$.asObservable()

  setEditClr(t : Iclr){
    this.editClrSub$.next(t)
  }

  onUpdate(up : Iclr){
    let get = this.colors.findIndex(u => u.id === up.id)
    this.colors[get] = up

    this._snackBar.opensnackBar(`Color is updated successfully!!!`)

    return of(up)
  }

  removeClr(id :string) : Observable<Iclr>{
    let get = this.colors.findIndex(t => t.id === id)
    let clr = this.colors.splice(get,1)

    this._snackBar.opensnackBar(`This color is removed successfully!!!`)

    return of(clr[0])
  }

}
