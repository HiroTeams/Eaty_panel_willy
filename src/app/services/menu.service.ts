import {Injectable} from '@angular/core';
import {Subject} from "rxjs";
import {CategoryModel} from "../models/category.model";
import {ArticleModel, CategoryArticleModel} from "../models/category-article.model";
import {ExtraModel} from "../models/extra.model";
import {HttpClient} from "@angular/common/http";
import {makeErrorMessage} from "../utils/error-message.function";

const GET_CATEGORIES_API = 'https://api.eaty.fr/company-main/manager/menu/category/';
const GET_ARTICLES_API = 'https://api.eaty.fr/company-main/manager/menu/article/';
const GET_EXTRAS_API = 'https://api.eaty.fr/company-main/manager/menu/extra/';

const POST_CATEGORY_API = 'https://api.eaty.fr/company-main/manager/menu/category/';
const POST_ARTICLE_API = 'https://api.eaty.fr/company-main/manager/menu/article/';
const POST_EXTRA_API = 'https://api.eaty.fr/company-main/manager/menu/extra/';

/*
companyId/targetId
 */
const PATCH_CATEGORY_API = 'https://api.eaty.fr/company-main/manager/menu/category/';
const PATCH_ARTICLE_API = 'https://api.eaty.fr/company-main/manager/menu/article/';
const PATCH_EXTRA_API = 'https://api.eaty.fr/company-main/manager/menu/extra/';



@Injectable({
  providedIn: 'root'
})
export class MenuService {

  categoriesSubject = new Subject<CategoryModel[]>();
  private categories: CategoryModel[] = [];

  articlesSubject = new Subject<CategoryArticleModel[]>();
  private articles: CategoryArticleModel[] = [];

  extrasSubject = new Subject<ExtraModel[]>();
  private extras: ExtraModel[] = [];


  constructor(
    private http: HttpClient
  ) {
  }

  emitCategories() {
    this.categoriesSubject.next(this.categories);
  }

  emitArticles() {
    this.articlesSubject.next(this.articles);
  }

  emitExtras() {
    this.extrasSubject.next(this.extras);
  }

  getCategories(): Promise<void> {
    return new Promise<void>(
      (resolve, reject) => {
        this.http.get(GET_CATEGORIES_API + localStorage.getItem('companyId'))
          .subscribe(
            (categories: CategoryModel[]) => {
              this.categories = categories;
              this.emitCategories();
              resolve();
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  getArticles(): Promise<void> {
    return new Promise<void>(
      (resolve, reject) => {
        this.http.get(GET_ARTICLES_API + localStorage.getItem('companyId'))
          .subscribe(
            (articles: CategoryArticleModel[]) => {
              this.articles = articles;
              this.emitArticles();
              resolve();
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  getExtras(): Promise<void> {
    return new Promise<void>(
      (resolve, reject) => {
        this.http.get(GET_EXTRAS_API + localStorage.getItem('companyId'))
          .subscribe(
            (extras: ExtraModel[]) => {
              this.extras = extras;
              this.emitExtras();
              resolve();
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  getArticleById(id: number): Promise<ArticleModel> {
    return new Promise<ArticleModel>(
      (resolve, reject) => {
        this.http.get(GET_ARTICLES_API + localStorage.getItem('companyId') + '/' + id)
          .subscribe(
            (article: ArticleModel) => {
              resolve(article);
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  getCategoryById(id: number): Promise<CategoryModel> {
    return new Promise<CategoryModel>(
      (resolve, reject) => {
        this.http.get(GET_CATEGORIES_API + localStorage.getItem('companyId') + '/' + id)
          .subscribe(
            (category: CategoryModel) => {
              resolve(category);
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  getExtraById(id: number): Promise<ExtraModel> {
    return new Promise<ExtraModel>(
      (resolve, reject) => {
        this.http.get(GET_EXTRAS_API + localStorage.getItem('companyId') + '/' + id)
          .subscribe(
            (extra: ExtraModel) => {
              resolve(extra);
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  addCategory(requestBody: { name: string, description: string, isActive: boolean }, image?: File): Promise<void> {
    const formData = new FormData();
    image && formData.append('image', image);
    for (const [key, value] of Object.entries(requestBody)) {
      value && formData.append(key, String(value));
    }
    return new Promise(
      (resolve, reject) => {
        this.http.post(POST_CATEGORY_API + localStorage.getItem('companyId'), formData)
          .subscribe(
            () => {
              resolve();
            },
            (error) => {
              reject(makeErrorMessage(error))
            }
          );
      }
    )
  }

  addArticle(
    requestBody: {
      name: string,
      price: number,
      description?: string,
      isActive: boolean,
      categoryId: number
    }, image?: File): Promise<ArticleModel>
  {
    const formData = new FormData();
    image && formData.append('image', image);
    for (const [key, value] of Object.entries(requestBody)) {
      value && formData.append(key, String(value));
    }
    return new Promise<ArticleModel>(
      (resolve, reject) => {
        this.http.post(POST_ARTICLE_API + localStorage.getItem('companyId'), formData)
          .subscribe(
            (article: ArticleModel) => {
              resolve(article);
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  addExtra(
    requestBody: {
      name: string,
      price: number
    }
  ): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.post(POST_EXTRA_API + localStorage.getItem('companyId'), requestBody)
          .subscribe(
            () => {resolve();},
            (error) => {reject(makeErrorMessage(error));}
          );
      }
    );
  }

  updateCategory(
    categoryId: number,
    requestBody?: {
      name?: string,
      description?: string,
      isActive?: boolean
    },
    image?: File
  ): Promise<void>{
    const formData = new FormData();
    image && formData.append('image', image);
    if(requestBody){
      for (const [key, value] of Object.entries(requestBody)) {
        formData.append(key, String(value));
      }
    }
    return new Promise<void>(
      (resolve, reject) => {
        this.http.patch(PATCH_CATEGORY_API + localStorage.getItem('companyId') + '/' + categoryId, formData)
          .subscribe(
            () => {resolve()},
            (error) => {reject(makeErrorMessage(error));}
          );
      }
    );
  }

  updateArticle(
    articleId: number,
    requestBody?: {
      name?: string,
      price?: number,
      description?: string,
      isActive?: boolean,
      categoryId?: number,
    },
    image?: File
  ): Promise<ArticleModel> {
    const formData = new FormData();
    image && formData.append('image', image);
    if (requestBody) {
      for (const [key, value] of Object.entries(requestBody)) {
        formData.append(key, String(value));
      }
    }
    return new Promise<ArticleModel>(
      (resolve, reject) => {
        this.http.patch(PATCH_ARTICLE_API + localStorage.getItem('companyId') + '/' + articleId, formData)
          .subscribe(
            (article: ArticleModel) => {
              resolve(article)
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          );
      }
    );
  }

  updateExtra(
    extraId: number,
    requestBody?: {
      name?: string,
      price?: number,
      articlesId?: number[]
    }
  ): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        if(!requestBody) resolve();
        this.http.patch(PATCH_EXTRA_API + localStorage.getItem('companyId') + '/' + extraId, requestBody)
          .subscribe(
            () => {resolve()},
            (error) => {
              reject(makeErrorMessage(error));
            }
          )
      }
    );
  }

  removeCategoryById(categoryId: number): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.delete(PATCH_CATEGORY_API + localStorage.getItem('companyId') + '/' + categoryId)
          .subscribe(() => {resolve()}, (e) => {reject()});
      }
    );
  }
  removeArticleById(articleId: number): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.delete(PATCH_ARTICLE_API + localStorage.getItem('companyId') + '/' + articleId)
          .subscribe(() => {resolve()}, (e) => {reject()});
      }
    );
  }
  removeExtraById(extraId: number): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.delete(PATCH_EXTRA_API + localStorage.getItem('companyId') + '/' + extraId)
          .subscribe(() => {resolve()}, (e) => {reject()});
      }
    );
  }
}
