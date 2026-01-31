import { Component, OnInit } from '@angular/core';
import { Istd } from '../models/std';
import { StudentService } from '../service/student.service';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})
export class StudentDashboardComponent implements OnInit {

  usersArr : Array<Istd> = []

  constructor(
    private _stdService : StudentService
  ) { }

  ngOnInit(): void {
    this._stdService.fetchData().subscribe(res => {
      this.usersArr = res
    })
  }


  getData(o : Istd){
    this.usersArr.push(o)
  }

}
