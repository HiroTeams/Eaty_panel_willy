import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MenuService} from "../../../../../services/menu.service";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {CategoryModel} from "../../../../../models/category.model";

@Component({
  selector: 'app-update-category',
  templateUrl: './update-category.component.html',
  styleUrls: ['./update-category.component.scss']
})
export class UpdateCategoryComponent implements OnInit {


  updateCategoryForm: FormGroup;

  image: File|null = null;

  error: string;

  constructor(
    private formBuilder: FormBuilder,
    private menuService: MenuService,
    private dialogRef: MatDialogRef<UpdateCategoryComponent>,
    @Inject(MAT_DIALOG_DATA)
    public categoryModel: CategoryModel,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm() {
    this.updateCategoryForm = this.formBuilder.group({
      name: [this.categoryModel.name, Validators.required],
      description: [this.categoryModel.description || ''],
      isActive: [this.categoryModel.isActive]
    });
  }

  onUpdateCategory() {
    var toUpdate = {};
    for (const [key, value] of Object.entries(this.updateCategoryForm.value)) {
     if(this.categoryModel[key] !== value){
       toUpdate[key] = value;
     }
    }
    if(Object.keys(toUpdate).length === 0 && !this.image){
      this.dialogRef.close();
      return;
    }
    if(Object.keys(toUpdate).length === 0){
      toUpdate = null;
    }
    console.log(toUpdate)
    this.menuService.updateCategory(this.categoryModel.id, this.updateCategoryForm.value, this.image)
      .then(() => {
        this.menuService.getCategories();
        this.dialogRef.close();
      })
      .catch((e) => this.error = e);
  }

  detectFiles(event) {
    this.image = event.target.files[0];
  }


}
