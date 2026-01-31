import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iclr } from '../../models/colors';
import { UuidService } from '../../service/uuid.service';
import { ColorsService } from '../../service/colors.service';

@Component({
  selector: 'app-colors-form',
  templateUrl: './colors-form.component.html',
  styleUrls: ['./colors-form.component.scss']
})
export class ColorsFormComponent implements OnInit {

  @ViewChild('clrForm') clrForm !: NgForm

  @Output() emitNewClr : EventEmitter<Iclr> = new EventEmitter<Iclr>()

  isInEditMode : boolean = false
  editClr !: string

  constructor(
    private _uuid : UuidService,
    private _clrService : ColorsService
  ) { }

  ngOnInit(): void {
    this.patchData()
  }

  onSubmit(){
    if(this.clrForm.valid){
      let obj : Iclr = {
        ...this.clrForm.value,
        id : this._uuid.uuid()
      }
      console.log(obj);

      this._clrService.createClr(obj).subscribe(res => {
        this.emitNewClr.emit(res)
      })
      
    }
  }

  patchData(){
    this._clrService.editClrSubObs$.subscribe(res => {
      this.clrForm.form.patchValue(res)
      this.isInEditMode = true
      this.editClr = res.id
    })
  }

  onUpdate(){
    if(this.clrForm.valid){
      let obj : Iclr = {
        ...this.clrForm.value,
        id : this.editClr
      }
      console.log(obj);
      
      this._clrService.onUpdate(obj).subscribe({
        next : data => {
          console.log(data);
          this.clrForm.reset()
        },
        error : err => {
          console.log(err);
        }
      })
    }
  }



}
