import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { StudentService } from '../../service/student.service';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../service/uuid.service';
import { Istd } from '../../models/std';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @ViewChild('stdForm') stdForm !: NgForm

  @Output() emitNewStd : EventEmitter<Istd> = new EventEmitter<Istd>()

  isInEditMode : boolean = false
  editStd !: string

  constructor(
    private _stdService : StudentService,
    private _uuid : UuidService
  ) { }

  ngOnInit(): void {
    this.patchData()
  }

  patchData(){
    this._stdService.editStdSubObs$.subscribe({
      next : data => {
        console.log(data);

        this.stdForm.form.patchValue(data)
        this.isInEditMode = true
        this.editStd = data.id
      }
    })
  }

  onSubmit(){
    if(this.stdForm.valid){
      let obj ={
        ...this.stdForm.value,
        id : this._uuid.uuid()
      }
      console.log(obj);
      this._stdService.createStd(obj).subscribe({
        next : data => {
          console.log(data);
          this.emitNewStd.emit(data)
        }
      })
    }
  }

  onUpdate(){
    if(this.stdForm.valid){
      let obj : Istd ={
        ...this.stdForm.value,
        id : this.editStd
      }
      console.log(obj);
      
      this._stdService.UpdateStd(obj).subscribe({
        next : data => {
          console.log(data);
          this.isInEditMode = false
          this.stdForm.reset()
        },
        error : err => {
          console.log(err);          
        }
      })
    }
  }

}
