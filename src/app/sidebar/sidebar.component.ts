import { Component, OnInit } from '@angular/core';
import {AuthService} from "../services/auth.service";
import {ActivatedRoute, Router} from "@angular/router";

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  opened = true;
  sidenavMode = 'side';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.sideModeChange();
  }

  sideModeChange(){
    this.sidenavMode = window.innerWidth >= 992 ? 'side' : 'over';
  }

  ngOnInit(): void {
    const companyId = localStorage.getItem('companyId');
    if(!companyId) {
      this.router.navigate(['./my_companies'])
    }
  }
  // tslint:disable-next-line:typedef
  onToggle(){
    this.opened = !this.opened;

  }
  onResize(event) {
    const width = event.srcElement.innerWidth;
    if(width >= 992){
      this.opened = true;
      this.sideModeChange();
    } else {
      this.opened = false;
      this.sideModeChange();
    }
  }

  onLogout(){
    this.authService.logout();
  }
}
