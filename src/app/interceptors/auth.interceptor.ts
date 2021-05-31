import {Injectable} from '@angular/core';
import {HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse} from '@angular/common/http';
import {Observable} from 'rxjs';
import {SpinnerService} from "../services/spinner.service";
import {tap} from "rxjs/operators";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private spinnerService: SpinnerService
  ) {
  }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = localStorage.getItem('token');

    this.spinnerService.show();

    if (token) {
      request = request.clone({
        headers: request.headers.set('Authorization', 'Bearer ' + token)
      });
    }

    return next.handle(request)
      .pipe(
        tap(
          (event: HttpEvent<any>) => {
            if(event instanceof HttpResponse){
              this.spinnerService.hide();
            }
          }, (error) => {
            this.spinnerService.hide();
          }
        )
      );
  }
}
