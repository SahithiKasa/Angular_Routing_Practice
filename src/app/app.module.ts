import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { MenuComponent } from './menu/menu.component';
import { TechnologyComponent } from './technology/technology.component';
import { TechnologyDetailsComponent } from './technology/technology-details/technology-details.component';
import { TechnologyTestComponent } from './technology-test/technology-test.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { FormsModule } from '@angular/forms';
import { authenticGuard } from './authentic.guard';
import { leaveGuard }   from './leave.guard';
import { clientService } from './client.service';


const routes: Routes = [
 {
  path:'menu',
  component:MenuComponent,

 },
 {
  path:'technology',
  component:TechnologyComponent,
  /*children:[
    {
       path:'test/:id',
      component:TechnologyTestComponent
    }
    ]*/

  },
   // {
       // path:'orders/orderstest',                  //https://localhost:4200/akkkkkagbgggg
  //   component:OrdersTestComponent
  // },
  {
    path: 'login-page',             //https://locahost:4200/login
    component: LoginPageComponent,
  },
  {
    path: 'technology-details/:technologyID',    //https://locahost:4200/orders/orders-details/1
    component: TechnologyDetailsComponent,                                            //                                   http://localhost:4200/orders-detail component: TechnologyDetailsComponent,
    canActivate   : [authenticGuard],
    canDeactivate : [leaveGuard]
  }
      
  
 
];
 
@NgModule({
  declarations: [AppComponent,MenuComponent, TechnologyComponent, TechnologyDetailsComponent, TechnologyTestComponent, LoginPageComponent],
  imports: [BrowserModule,FormsModule,RouterModule.forRoot(routes)],
  providers: [],
  bootstrap: [AppComponent],

})
export class AppModule { }