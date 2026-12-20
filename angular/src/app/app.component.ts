import { Component } from '@angular/core';

@Component({
  selector: 'ngx-app',
  template: `
  <ngx-appdum>


    <router-outlet></router-outlet>
  </ngx-appdum>
  `,
})
export class AppComponent { 

  constructor(){
    console.log('app componnet loaded')
  }
}
