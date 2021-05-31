import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MenuService} from "../../../../../services/menu.service";
import {MatDialogRef} from "@angular/material/dialog";

@Component({
  selector: 'app-add-category',
  templateUrl: './add-category.component.html',
  styleUrls: ['./add-category.component.scss']
})
export class AddCategoryComponent implements OnInit {

  addCategoryForm: FormGroup;

  image: File|null = null;

  error: string;

  constructor(
    private formBuilder: FormBuilder,
    private menuService: MenuService,
    private dialogRef: MatDialogRef<AddCategoryComponent>,
  ) {
  }

  ngOnInit(): void {
    this.initForm();
    setTimeout(() => {
      this.addCategoryForm.patchValue({isActive: true});
    }, 500);
  }

  initForm() {
    this.addCategoryForm = this.formBuilder.group({
      name: ['', Validators.required],
      description: [''],
      isActive: ['']
    });
  }

  onAddCategory() {
    this.menuService.addCategory(this.addCategoryForm.value, this.image)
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
