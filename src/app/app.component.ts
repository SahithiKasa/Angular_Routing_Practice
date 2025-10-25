import { Component,OnInit } from '@angular/core';
import { clientService  } from './client.service';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Angular_Routing_Practice';

  constructor(private clientServce : clientService){
  }
ngOnInit() {
      this.clientServce.usernameEmitter.subscribe((uname:string) =>{
          this.userName = uname;
      });
  }

  locastorageItem : string | null = localStorage.getItem('username');
  userName        : string        = this.locastorageItem ? this.locastorageItem : 'Guest';

}
