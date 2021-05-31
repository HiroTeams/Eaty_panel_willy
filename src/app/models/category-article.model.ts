import {CategoryModel} from "./category.model";
import {ExtraModel} from "./extra.model";

export class ArticleModel {
  public id: number;
  public name: string;
  public price: string;
  public description: string | null;
  public isActive: boolean;
  public image: string | null;
  public extras?: ExtraModel[];
}

export class CategoryArticleModel extends CategoryModel {
  public articles: ArticleModel[];
}
