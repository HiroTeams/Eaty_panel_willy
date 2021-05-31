import { Component, OnInit } from '@angular/core';
import {OrderService} from "../../../services/order.service";
import {Subscription} from "rxjs";
import {OrderModel} from "../../../models/order.model";

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss']
})
export class OrderComponent implements OnInit {

  tableNumber: number;

  private ordersSub: Subscription;
  orders: OrderModel[]

  constructor(
    private orderService: OrderService
  ) { }

  ngOnInit(): void {
    this.ordersSub = this.orderService.ordersSubject.subscribe(
      (orders: OrderModel[]) => {
      this.orders = orders;
    })
    this.orderService.getOrders();
  }

  onAddTable(){
    if(!this.tableNumber){
      return;
    }
    this.orderService.addOrder(this.tableNumber).then(() => this.orderService.getOrders());
    delete this.tableNumber;
  }

  onRemoveTable(orderId: number){
    this.orderService.removeOrder(orderId)
      .then(() => {
        this.orderService.getOrders();
      })
  }

}
