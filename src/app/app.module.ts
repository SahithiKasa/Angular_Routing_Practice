import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { MenuComponent } from './menu/menu.component';
import { TechnologyComponent } from './technology/technology.component';
import { TechnologyDetailsComponent } from './technology/technology-details/technology-details.component';
const routes: Routes = [
 {
  path:'menu',
  component:MenuComponent,

 },
 {
  path:'technology',
  component:TechnologyComponent,
 },
 {
  path:'technology-details/:technologyID',
  component:TechnologyDetailsComponent
 }
];
 
@NgModule({
  declarations: [AppComponent,MenuComponent, TechnologyComponent, TechnologyDetailsComponent],
  imports: [BrowserModule,RouterModule.forRoot(routes)],
  providers: [],
  bootstrap: [AppComponent],

})
export class AppModule { }