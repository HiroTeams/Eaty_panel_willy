import {ChangeDetectorRef, Component, OnDestroy, OnInit} from '@angular/core';
import {SpinnerService} from "./services/spinner.service";
import {Subscription} from "rxjs/Subscription";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, OnDestroy{


  title = 'Panel';

  private showSpinnerSubscription: Subscription;
  showSpinner: boolean = false;

  constructor(
    private spinnerService: SpinnerService,
    private cdRef : ChangeDetectorRef
  ) {

  }

  ngOnInit(): void {
    this.showSpinnerSubscription = this.spinnerService.visibility.subscribe(
      (showSpinner) => {
        this.showSpinner = showSpinner;
        this.cdRef.detectChanges();
      }
    );
  }

  ngOnDestroy(): void {
    this.showSpinnerSubscription.unsubscribe();
  }
}
