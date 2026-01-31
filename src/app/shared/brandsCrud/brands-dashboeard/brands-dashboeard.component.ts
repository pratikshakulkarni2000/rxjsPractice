import { Component, OnInit } from '@angular/core';
import { Ibrand } from '../models/brands';
import { BrandsService } from '../service/brands.service';

@Component({
  selector: 'app-brands-dashboeard',
  templateUrl: './brands-dashboeard.component.html',
  styleUrls: ['./brands-dashboeard.component.scss']
})
export class BrandsDashboeardComponent implements OnInit {

  brandsArr :Ibrand[] = []

  constructor(
    private _service : BrandsService
  ) { }

  ngOnInit(): void {
    this._service.fetchData().subscribe(res => {
      this.brandsArr = res
    })
  }

  getData(g : Ibrand){
    this.brandsArr.unshift(g)
  }


}
