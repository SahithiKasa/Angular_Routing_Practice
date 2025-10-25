import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { clientService} from '../client.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.css']
})
export class LoginPageComponent {

  username=" sahithi";
  constructor(private router:Router,private clientService : clientService){}

  evtLoginPage(){
    localStorage.setItem("username",this.username);

    this.clientService.usernameEmitter.emit(this.username);
    this.router.navigate(["/technology"]);
  }
}
