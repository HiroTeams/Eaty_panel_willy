import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from "rxjs";
import {ExtraModel} from "../../../../models/extra.model";
import {MenuService} from "../../../../services/menu.service";
import {AddExtraComponent} from "../dialog/add-extra/add-extra.component";
import {MatDialog} from "@angular/material/dialog";
import {CategoryModel} from "../../../../models/category.model";
import {UpdateCategoryComponent} from "../dialog/update-category/update-category.component";
import {UpdateExtraComponent} from "../dialog/update-extra/update-extra.component";

@Component({
  selector: 'app-extra',
  templateUrl: './extra.component.html',
  styleUrls: ['./extra.component.scss']
})
export class ExtraComponent implements OnInit, OnDestroy {

  private extrasSub: Subscription;
  extras: ExtraModel[] = [];

  constructor(
    private menuService: MenuService,
    private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
      this.extrasSub = this.menuService.extrasSubject.subscribe(
        (extras: ExtraModel[]) => {
          this.extras = extras;
        }
      );
      this.menuService.getExtras();
  }

  ngOnDestroy(): void {
    this.extrasSub.unsubscribe();
  }

  onAddExtra(){
    this.dialog.open(AddExtraComponent, {
      width: '500px'
    });
  }

  onUpdateExtra(extra: ExtraModel){
    this.dialog.open(UpdateExtraComponent, {
      width: '500px',
      data: {
        ...extra
      }
    });
  }

  onRemoveExtra(id: number){
    this.menuService.removeExtraById(id).then(
      () => {
        this.menuService.getExtras();
      }
    )
  }
}
