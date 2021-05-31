import {Component, OnDestroy, OnInit} from '@angular/core';
import {MenuService} from "../../../../services/menu.service";
import {Subscription} from "rxjs/Subscription";
import {CategoryModel} from "../../../../models/category.model";
import {MatDialog} from "@angular/material/dialog";
import {AddCategoryComponent} from "../dialog/add-category/add-category.component";
import {UpdateCategoryComponent} from "../dialog/update-category/update-category.component";

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit, OnDestroy {

  private categoriesSub: Subscription;
  categories: CategoryModel[] = [];

  constructor(
    private menuService: MenuService,
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.categoriesSub = this.menuService.categoriesSubject.subscribe(
      (categories: CategoryModel[]) => {
        this.categories = categories;
      }
    );
    this.menuService.getCategories();
  }


  ngOnDestroy(): void {
    this.categoriesSub.unsubscribe();
  }

  onAddCategory(){
    this.dialog.open(AddCategoryComponent, {
      width: '500px'
    });
  }

  onUpdateCategory(category: CategoryModel){
    this.dialog.open(UpdateCategoryComponent, {
      width: '500px',
      data: {
        ...category
      }
    });
  }

  onRemoveCategory(id: number){
    this.menuService.removeCategoryById(id).then(
      () => {
        this.menuService.getCategories();
      }
    )
  }
}
