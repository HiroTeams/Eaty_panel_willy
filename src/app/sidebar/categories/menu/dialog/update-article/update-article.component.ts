import {Component, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Subscription} from "rxjs";
import {CategoryModel} from "../../../../../models/category.model";
import {ExtraModel} from "../../../../../models/extra.model";
import {MenuService} from "../../../../../services/menu.service";
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {ArticleModel} from "../../../../../models/category-article.model";

@Component({
  selector: 'app-update-article',
  templateUrl: './update-article.component.html',
  styleUrls: ['./update-article.component.scss']
})
export class UpdateArticleComponent implements OnInit {

  updateArticleForm: FormGroup;

  image: File | null = null;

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
    private dialogRef: MatDialogRef<UpdateArticleComponent>,
    @Inject(MAT_DIALOG_DATA)
    public articleModel: ArticleModel
  ) {

  }

  ngOnInit() {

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
      this.articleModel.extras.forEach(extra => this.selectedExtrasIds.push(extra.id));
    }, 400)
  }

  initForm() {


    this.updateArticleForm = this.formBuilder.group({
      name: [this.articleModel.name, Validators.required],
      price: [this.articleModel.price, Validators.required],
      description: [this.articleModel.description || ''],
      // @ts-ignore
      categoryId: [this.articleModel.categoryId, Validators.required],
      isActive: [this.articleModel.isActive],
      selectedExtra: ['']
    });
  }

  onUpdateArticle() {
    const body = {...this.updateArticleForm.value};
    delete body.selectedExtra;

    var toUpdate = {};
    for (const [key, value] of Object.entries(body)) {
      if (this.articleModel[key] != value) {
        toUpdate[key] = value;
      }
    }
    if (Object.keys(toUpdate).length === 0 && !this.image && !this.hasExtraChange()) {
      this.dialogRef.close();
      return;
    }
    if (Object.keys(toUpdate).length === 0) {
      toUpdate = null;
    }

    this.menuService.updateArticle(this.articleModel.id, body, this.image)
      .then((article: ArticleModel) => {
        //todo optimise here
        if(this.hasExtraChange()){
          for (const extraId of this.getRemovedExtras()){
            const articlesId = this.getExtraById(extraId).articles;
            const articleIndex = articlesId.indexOf(this.articleModel.id);
            articlesId.splice(articleIndex, 1);
            this.menuService.updateExtra(extraId, {
              articlesId
            })
          }
          if (this.selectedExtrasIds.length !== 0) {
            for (const extraId of this.selectedExtrasIds) {
              const articlesId = this.getExtraById(extraId).articles;
              articlesId.push(article.id);
              this.menuService.updateExtra(extraId, {
                articlesId
              })
            }
          }
        }
        this.menuService.getArticles();
        this.dialogRef.close();
      })
      .catch((e) => this.error = e);
  }

  hasExtraChange(): boolean {
    const baseExtrasIds = this.articleModel.extras.map((extra => {
      return extra.id
    }));
    for (const id of baseExtrasIds) {
      const index = this.selectedExtrasIds.indexOf(id);
      if (index === -1) return true;
    }
    for (const id of this.selectedExtrasIds) {
      const index = baseExtrasIds.indexOf(id);
      if (index === -1) return true;
    }
    return false;
  }

  getRemovedExtras(): number[] {
    const removedExtra = [];
    for (const id of this.articleModel.extras.map((extra) => {
      return extra.id
    })) {
      const index = this.selectedExtrasIds.indexOf(id);
      if (index === -1) removedExtra.push(id);
    }
    return removedExtra;
  }

  detectFiles(event) {
    this.image = event.target.files[0];
  }


  onAddExtra() {
    delete this.alreadyExistExtra;
    if (!this.updateArticleForm.value.selectedExtra)
      return;
    const extraId = +this.updateArticleForm.value.selectedExtra;
    if (this.selectedExtrasIds.indexOf(extraId) !== -1) {
      this.alreadyExistExtra = `Le supplément ${this.getExtraById(extraId).name} est déjà dans cet article `
      return;
    }
    this.selectedExtrasIds.push(extraId);
  }

  onRemoveExtra(id: number) {
    const index = this.selectedExtrasIds.findIndex((selectedId: number) => {
      return selectedId === id
    });
    this.selectedExtrasIds.splice(index, 1);
  }

  getExtraById(id: number): ExtraModel {
    const index = this.extras.findIndex((extra: ExtraModel) => {
      return extra.id === id
    });

    return this.extras[index];
  }


}
