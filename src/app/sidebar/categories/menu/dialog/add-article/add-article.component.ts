import { Component, OnInit } from '@angular/core';
import {FormArray, FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MenuService} from "../../../../../services/menu.service";
import {MatDialogRef} from "@angular/material/dialog";
import {Subscription} from "rxjs";
import {CategoryModel} from "../../../../../models/category.model";
import {ExtraModel} from "../../../../../models/extra.model";
import {ArticleModel} from "../../../../../models/category-article.model";

@Component({
  selector: 'app-add-article',
  templateUrl: './add-article.component.html',
  styleUrls: ['./add-article.component.scss']
})
export class AddArticleComponent implements OnInit {

  addArticleForm: FormGroup;

  image: File|null = null;

  error: string;

  categoriesSub: Subscription;
  categories: CategoryModel[] = [];

  extrasSub: Subscription;
  extras: ExtraModel[] = [];

  selectedExtrasIds: number[] = [];

  alreadyExistExtra: string;

  constructor(
    private formBuilder: FormBuilder,
    private menuService: MenuService,
    private dialogRef: MatDialogRef<AddArticleComponent>,
  ) {
  }

  ngOnInit(): void {

    this.categoriesSub = this.menuService.categoriesSubject.subscribe(
      (categories: CategoryModel[]) => {
        this.categories = categories;
      }
    );
    this.menuService.getCategories();

    this.extrasSub = this.menuService.extrasSubject.subscribe(
      (extras: ExtraModel[]) => {
        this.extras = extras;
      }
    );
    this.menuService.getExtras();
    this.initForm();
    setTimeout(() => {
      this.addArticleForm.patchValue({isActive: true});
    }, 500);
  }

  initForm() {
    this.addArticleForm = this.formBuilder.group({
      name: ['', Validators.required],
      price: ['', Validators.required],
      description: [''],
      categoryId: ['', Validators.required],
      isActive: [''],
      selectedExtra: ['']
    });
  }

  onAddArticle() {
    const body = {...this.addArticleForm.value};
    delete body.selectedExtra;
    this.menuService.addArticle(body, this.image)
      .then((article: ArticleModel) => {
        if(this.selectedExtrasIds.length !== 0){
          for (const extraId of this.selectedExtrasIds){
            const articlesId = this.getExtraById(extraId).articles;
            articlesId.push(article.id);
            this.menuService.updateExtra(extraId, {
              articlesId
            })
          }
        }
        this.menuService.getArticles();
        this.dialogRef.close();
      })
      .catch((e) => this.error = e);
  }

  detectFiles(event) {
    this.image = event.target.files[0];
  }


  onAddExtra() {
    delete this.alreadyExistExtra;
    if(!this.addArticleForm.value.selectedExtra)
      return;
    const extraId = +this.addArticleForm.value.selectedExtra;
    if(this.selectedExtrasIds.indexOf(extraId) !== -1){
      this.alreadyExistExtra = `Le supplément ${this.getExtraById(extraId).name} est déjà dans cet article `
      return;
    }
    this.selectedExtrasIds.push(extraId);
  }

  onRemoveExtra(id: number){
    const index = this.selectedExtrasIds.findIndex((selectedId: number) => {return selectedId === id});
    this.selectedExtrasIds.splice(index, 1);
  }

  getExtraById(id: number): ExtraModel{
    const index = this.extras.findIndex((extra: ExtraModel) => {return extra.id === id});

    return this.extras[index];
  }

}
