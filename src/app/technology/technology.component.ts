import { Component, OnInit } from '@angular/core';
import { TechnologyService } from '../technology.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-technology',
  templateUrl: './technology.component.html',
  styleUrls: ['./technology.component.css']
})
export class TechnologyComponent implements OnInit {
  constructor(private technologyservice:TechnologyService,private router:Router){}
  Technologies:any=[];
  ngOnInit(): void {
    this.Technologies=this.technologyservice.getTechnology();
  }
   evtNavigation(TechnologyID:any){
    this.router.navigate(['/technology-details',TechnologyID])
   }
}
