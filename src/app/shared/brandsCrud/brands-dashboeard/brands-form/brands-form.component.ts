import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { BrandsService } from '../../service/brands.service';
import { Ibrand } from '../../models/brands';
import { UuidService } from '../../service/uuid.service';

@Component({
  selector: 'app-brands-form',
  templateUrl: './brands-form.component.html',
  styleUrls: ['./brands-form.component.scss']
})
export class BrandsFormComponent implements OnInit {

  @ViewChild('brandform') brandForm !: NgForm

  @Output() emitAddbrand : EventEmitter<Ibrand> = new EventEmitter<Ibrand>()

  isInEditMode : boolean = false
  editBrands !: string

  constructor(
    private _service : BrandsService,
    private _uuid : UuidService
  ) { }

  ngOnInit(): void {
    this.patchData()
  }

    patchData(){
      this._service.editBrandSubObs$.subscribe(res => {
        this.brandForm.form.patchValue(res)
        this.isInEditMode = true
        this.editBrands = res.id
      })
    }
    

    onUpdate(){
      if(this.brandForm.valid){
        let obj : Ibrand = {
          ...this.brandForm.value,
          id : this.editBrands
        }
        this._service.update(obj).subscribe(res => {
          console.log(res);
          this.isInEditMode = false
          this.brandForm.reset()
        })
      }
    }

  onSubmit(){
    if(this.brandForm.valid){
      let obj : Ibrand = {
        ...this.brandForm.value,
        id : this._uuid.uuid()
      }

      this._service.createBrand(obj).subscribe(res => {
        this.emitAddbrand.emit(obj)
      })
    }
  }

}
