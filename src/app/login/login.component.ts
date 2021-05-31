import {Component,  OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AuthService} from "../services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  loginForm: FormGroup;

  error: string;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.authService.verifyToken()
      .then(() =>
        this.router.navigate(['/my_companies'])
      ).catch(_ => {})
  }

  initForm(){
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      isPermanent: ['']
    });
  }

  onLogin(){
    delete this.error;
    const isPermanent = !!this.loginForm.value.isPermanent;
    this.authService.login(
      this.loginForm.value.username,
      this.loginForm.value.password,
      isPermanent
    ).catch(
      (error) => {
        this.error = error;
      }
    )
  }

}

