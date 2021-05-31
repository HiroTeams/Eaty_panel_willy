import { Injectable } from '@angular/core';
import {Subject} from "rxjs";
import {OrderModel} from "../models/order.model";
import {HttpClient} from "@angular/common/http";

const GET_ALL_ORDER_API = 'https://api.eaty.fr/company-main/order/';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  ordersSubject = new Subject<OrderModel[]>();
  private orders: OrderModel[] = [];


  constructor(
    private http: HttpClient
  ) { }

  emitOrders() {
    this.ordersSubject.next(this.orders);
  }

  getOrders(): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.get(GET_ALL_ORDER_API + localStorage.getItem('companyId'))
          .subscribe(
            (orders: OrderModel[]) => {
              this.orders = orders;
              this.emitOrders();
              resolve()
            },
            () => {reject()}
          )
      }
    )
  }

  addOrder(tableNumber: number): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.post(GET_ALL_ORDER_API + localStorage.getItem('companyId'), {tableNumber})
          .subscribe(
            () => {
              resolve()
            },
            () => {reject()}
          )
      }
    )
  }

  removeOrder(orderId: number): Promise<void>{
    return new Promise<void>(
      (resolve, reject) => {
        this.http.delete(GET_ALL_ORDER_API + + localStorage.getItem('companyId') + '/' + orderId)
          .subscribe(() => {resolve()}, () => {reject()})
      }
    );
  }
}
