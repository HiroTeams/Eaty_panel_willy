import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MenuService} from "../../../../../services/menu.service";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {ExtraModel} from "../../../../../models/extra.model";

@Component({
  selector: 'app-update-extra',
  templateUrl: './update-extra.component.html',
  styleUrls: ['./update-extra.component.scss']
})
export class UpdateExtraComponent implements OnInit {


  updateExtraForm: FormGroup;

  error: string;

  constructor(
    private formBuilder: FormBuilder,
    private menuService: MenuService,
    private dialogRef: MatDialogRef<UpdateExtraComponent>,
    @Inject(MAT_DIALOG_DATA)
    public extraModel: ExtraModel,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.updateExtraForm = this.formBuilder.group({
      name: [this.extraModel.name, Validators.required],
      price: [this.extraModel.price, Validators.required],
    });
  }

  onUpdateExtra() {
    const toUpdate = {};
    for (const [key, value] of Object.entries(this.updateExtraForm.value)) {
      if(this.extraModel[key] != value){
        toUpdate[key] = value;
      }
    }
    if(Object.keys(toUpdate).length === 0){
      this.dialogRef.close();
      return;
    }
    this.menuService.updateExtra(this.extraModel.id, this.updateExtraForm.value)
      .then(() => {
        this.menuService.getExtras();
        this.dialogRef.close();
      })
      .catch((e) => this.error = e);
  }


}
