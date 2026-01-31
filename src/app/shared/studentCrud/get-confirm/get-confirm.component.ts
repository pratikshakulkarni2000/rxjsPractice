import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from "@angular/material/button";

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss'],
})
export class GetConfirmComponent implements OnInit {
  getMsg !: string
  constructor(
    private _matdialogref : MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) msg : string
  ) { 
    this.getMsg = msg
  }

  onClose(flag : boolean){
    this._matdialogref.close(flag)
  }

  ngOnInit(): void {
  }

}
