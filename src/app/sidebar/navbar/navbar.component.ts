import { Component, OnInit } from '@angular/core';
import {SidebarComponent} from '../sidebar.component';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  constructor(private sidebar: SidebarComponent) { }

  ngOnInit(): void {
  }
  onToggle(){
    this.sidebar.onToggle();
  }

}
