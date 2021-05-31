import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit{


  menuCategory = 'category';

  constructor() {
  }

  ngOnInit(): void {
    const menuCategory = localStorage.getItem('menuCategory');
    if (menuCategory) {
      this.menuCategory = menuCategory;
    }
  }

  onNavigate(menuCategory: string) {
    this.menuCategory = menuCategory;
    localStorage.setItem('menuCategory', menuCategory);
  }

}
