import { Injectable } from '@angular/core';
import { Ibrand } from '../models/brands';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, of, Subject } from 'rxjs';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class BrandsService {

  brands : Array<Ibrand> = [
    {
      bName : 'Dell',
      id : '1'
    },
    {
      bName : 'MacBook',
      id : '2'
    },
    {
      bName : 'Hp',
      id : '3'
    }
  ]

  constructor(
    private _snackbar : SnackbarService
  ) { }

  fetchData() : Observable<Ibrand[]>{
    return of(this.brands)
  }

  createBrand(b : Ibrand){
    this._snackbar.opensnackbar(`Added successfully !!!`)
    return of (b)
  }

  private editBrandSub$ : Subject<Ibrand> = new Subject<Ibrand>()

  editBrandSubObs$ : Observable<Ibrand> = this.editBrandSub$.asObservable()

  setEdit(e : Ibrand){
    this.editBrandSub$.next(e)
  }

  update(up : Ibrand){
    let get = this.brands.findIndex(t => t.id === up.id)
    this.brands[get] = up

    this._snackbar.opensnackbar(`Updated successfully!!!`)

    return of(this.brands)
  }


  remove(id:string):Observable<Ibrand>{
    let get = this.brands.findIndex(r => r.id === id)
    this.brands.splice(get,1)

    this._snackbar.opensnackbar(`Removed successfully!!!`)

    return of(this.brands[0])
  }

}
