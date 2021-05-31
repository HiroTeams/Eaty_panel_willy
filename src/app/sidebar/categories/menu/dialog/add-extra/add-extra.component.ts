import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MenuService} from "../../../../../services/menu.service";
import {MatDialogRef} from "@angular/material/dialog";

@Component({
  selector: 'app-add-extra',
  templateUrl: './add-extra.component.html',
  styleUrls: ['./add-extra.component.scss']
})
export class AddExtraComponent implements OnInit {

  addExtraForm: FormGroup;

  error: string;

  constructor(
    private formBuilder: FormBuilder,
    private menuService: MenuService,
    private dialogRef: MatDialogRef<AddExtraComponent>,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.addExtraForm = this.formBuilder.group({
      name: ['', Validators.required],
      price: ['', Validators.required],
    });
  }

  onAddExtra() {
    this.menuService.addExtra(this.addExtraForm.value)
      .then(() => {
        this.menuService.getExtras();
        this.dialogRef.close();
      })
      .catch((e) => this.error = e);
  }



}
