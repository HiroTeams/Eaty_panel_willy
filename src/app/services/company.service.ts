import { Injectable } from '@angular/core';
import {Subject} from "rxjs";
import {MyCompanyModel} from "../models/my-company.model";
import {HttpClient} from "@angular/common/http";
import {makeErrorMessage} from "../utils/error-message.function";
import {stringify} from "querystring";

const GET_SELF_COMPANIES_API = 'https://api.eaty.fr/company-main/company/self';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  myCompaniesSubject = new Subject<MyCompanyModel[]>();
  private companies: MyCompanyModel[] = []

  constructor(
    private http: HttpClient
  ) { }

  emitMyCompanies(){
    this.myCompaniesSubject.next(this.companies);
  }

  getUserCompanies() {
    return new Promise<void>(
      (resolve, reject) => {
        this.http.get(GET_SELF_COMPANIES_API)
          .subscribe(
            (myCompanies: MyCompanyModel[]) => {
                this.companies = myCompanies;
                this.emitMyCompanies();
                resolve();
            },
            (error) => {
              reject(makeErrorMessage(error));
            }
          )
      }
    );
  }

  setSelectedCompany(id: number){
    localStorage.setItem('companyId', String(id));
  }

  getSelectedCompany(): number|null{
    const id = localStorage.getItem('companyId');
    if(!id) return null;
    return +id;
  }
}
