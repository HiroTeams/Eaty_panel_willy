import {Component, OnDestroy, OnInit} from '@angular/core';
import {Subscription} from "rxjs";
import {ArticleModel, CategoryArticleModel} from "../../../../models/category-article.model";
import {MenuService} from "../../../../services/menu.service";
import {MatDialog} from "@angular/material/dialog";
import {AddArticleComponent} from "../dialog/add-article/add-article.component";
import {UpdateArticleComponent} from "../dialog/update-article/update-article.component";

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.scss']
})
export class ArticleComponent implements OnInit, OnDestroy {

  private articlesSub: Subscription;
  articles: CategoryArticleModel[];

  constructor(
    private menuService: MenuService,
    private dialog: MatDialog
  ) {
  }

  ngOnInit(): void {
    this.articlesSub = this.menuService.articlesSubject.subscribe(
      (articles: CategoryArticleModel[]) => {
        this.articles = articles;
      }
    );
    this.menuService.getArticles();
  }

  ngOnDestroy(): void {
    this.articlesSub.unsubscribe();
  }

  onAddArticle() {
    this.dialog.open(AddArticleComponent, {
      width: '500px'
    });
  }

  onUpdateArticle(selectedArticle: ArticleModel, categoryId: number) {
    this.menuService.getArticleById(selectedArticle.id).then(
      (article) => {
        this.dialog.open(UpdateArticleComponent, {
          width: '500px',
          data: {
            ...article,
            categoryId: categoryId
          }
        });
      }
    );
  }
  onRemoveArticle(id: number){
    this.menuService.removeArticleById(id).then(
      () => {
        this.menuService.getArticles();
      }
    )
  }
}
