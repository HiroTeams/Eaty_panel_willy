import { Component, OnInit } from '@angular/core';
import {MyCompanyModel} from "../models/my-company.model";
import {Subscription} from "rxjs";
import {CompanyService} from "../services/company.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-my-companies',
  templateUrl: './my-companies.component.html',
  styleUrls: ['./my-companies.component.scss']
})
export class MyCompaniesComponent implements OnInit {

  myCompanies: MyCompanyModel[] = [];
  myCompaniesSub: Subscription;

  constructor(
    private companyService: CompanyService,
    private router: Router
  ) { }

  async ngOnInit(): Promise<void> {
    this.myCompaniesSub = this.companyService.myCompaniesSubject.subscribe(
      (myCompanies: MyCompanyModel[]) => {
        this.myCompanies = myCompanies;
      }
    );
    await this.companyService.getUserCompanies();
  }

  onSelectCompany(id: number){
    this.companyService.setSelectedCompany(id);
    this.router.navigate(['./panel', {
      outlets: {
        panel: 'dashboard'
      }
    }]);
  }

}
