import {BrowserModule} from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import {RouterModule, Routes} from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MaterialModule} from './material/material.module';
import { SidebarComponent } from './sidebar/sidebar.component';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {NavbarComponent} from './sidebar/navbar/navbar.component';
import { FooterComponent } from './sidebar/footer/footer.component';
import { DashboardComponent } from './sidebar/categories/dashboard/dashboard.component';
import { MenuComponent } from './sidebar/categories/menu/menu.component';
import { LoginComponent } from './login/login.component';
import {AuthGuard} from "./services/auth.guard";
import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import {AuthInterceptor} from "./interceptors/auth.interceptor";
import { MyCompaniesComponent } from './my-companies/my-companies.component';
import { ArticleComponent } from './sidebar/categories/menu/article/article.component';
import { ExtraComponent } from './sidebar/categories/menu/extra/extra.component';
import { CategoryComponent } from './sidebar/categories/menu/category/category.component';
import {NgModule} from "@angular/core";
import { AddCategoryComponent } from './sidebar/categories/menu/dialog/add-category/add-category.component';
import { UpdateCategoryComponent } from './sidebar/categories/menu/dialog/update-category/update-category.component';
import { AddArticleComponent } from './sidebar/categories/menu/dialog/add-article/add-article.component';
import { UpdateArticleComponent } from './sidebar/categories/menu/dialog/update-article/update-article.component';
import { AddExtraComponent } from './sidebar/categories/menu/dialog/add-extra/add-extra.component';
import { UpdateExtraComponent } from './sidebar/categories/menu/dialog/update-extra/update-extra.component';
import { OrderComponent } from './sidebar/categories/order/order.component';

const appRoutes: Routes = [
  {path: 'auth/login', component: LoginComponent},
  {path: 'my_companies', component: MyCompaniesComponent},
  {path: 'panel', canActivate: [AuthGuard], component: SidebarComponent, children: [
      {path: 'dashboard', outlet: 'panel', component: DashboardComponent},
      {path: 'menu', outlet: 'panel', component: MenuComponent},
      {path: 'order', outlet: 'panel', component: OrderComponent},
    ]},
  {path: '', redirectTo: 'auth/login', pathMatch: 'full'},
  //{path: '**', redirectTo: 'auth/login'}
];

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    NavbarComponent,
    FooterComponent,
    DashboardComponent,
    MenuComponent,
    LoginComponent,
    MyCompaniesComponent,
    ArticleComponent,
    ExtraComponent,
    CategoryComponent,
    AddCategoryComponent,
    UpdateCategoryComponent,
    AddArticleComponent,
    UpdateArticleComponent,
    AddExtraComponent,
    UpdateExtraComponent,
    OrderComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    MaterialModule,
    ReactiveFormsModule,
    RouterModule.forRoot(appRoutes)
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
