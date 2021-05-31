import { Injectable } from '@angular/core';
import {BehaviorSubject} from "rxjs";
import {HttpClient} from "@angular/common/http";
import {Router} from "@angular/router";
import {makeErrorMessage} from "../utils/error-message.function";

const LOGIN_API = 'https://api.eaty.fr/user/login';
const VERIFY_TOKEN_API = 'https://api.eaty.fr/user/self';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  isAuth$ = new BehaviorSubject<boolean>(false);
  token: string;
  username: string;
  email: string;

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  login(username: string, password: string, isPermanent = false): Promise<void>{

    return new Promise<void>(
      (resolve, reject) => {
        const api = isPermanent ? LOGIN_API + '?permanent=true' : LOGIN_API;
        console.log(api)
        this.http.post(api, {
          username,
          password
        })
          .subscribe(
            (successLogin: {email: string, username: string, accessToken: string}) => {
              this.token = successLogin.accessToken;
              this.email = successLogin.email;
              this.username = successLogin.username;
              localStorage.setItem('token', successLogin.accessToken)
              this.isAuth$.next(true);
              this.router.navigate(['/my_companies'])
              resolve()
            },
            (error) => {
              reject(makeErrorMessage(error))
            }
          );
      }
    );
  }

  verifyToken(){
    return new Promise<void>(
      (resolve, reject) => {
        this.http.get(VERIFY_TOKEN_API)
          .subscribe(
            (user) => {
              // @ts-ignore
              this.email = user.email;
              // @ts-ignore
              this.username = user.username;
              this.token = localStorage.getItem('token');
              this.isAuth$.next(true);
              resolve();
            },
            (error) => {
              reject();
            }
          )
      }
    );
  }

  logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('companyId');
    delete this.email;
    delete this.username;
    delete this.token;
    this.router.navigate(['/auth/login'])
  }
}
