import { Component, OnInit } from '@angular/core';
import { Iclr } from '../models/colors';
import { ColorsService } from '../service/colors.service';

@Component({
  selector: 'app-colors-dashboard',
  templateUrl: './colors-dashboard.component.html',
  styleUrls: ['./colors-dashboard.component.scss']
})
export class ColorsDashboardComponent implements OnInit {

  colorsArr : Iclr[] = []

  constructor(
    private _clrService : ColorsService
  ) { }

  ngOnInit(): void {
    this._clrService.fetchAllData().subscribe(res => {
      this.colorsArr = res;
    })
  }

  getNewClr(t : Iclr){
    this.colorsArr.push(t)
  }

}
