import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TechnologyService } from 'src/app/technology.service';
@Component({
  selector: 'app-technology-details',
  templateUrl: './technology-details.component.html',
  styleUrls: ['./technology-details.component.css']
})
export class TechnologyDetailsComponent implements OnInit {
  constructor(public activateRoute:ActivatedRoute , public technologyservice:TechnologyService){}
 
    SelectedCourses :any;
       
     TechnolgyInfor:any;
     ngOnInit(): void {
       this.activateRoute.params.subscribe((result:any)=>{
        console.log("From technologydetails", result);
 
        this.TechnolgyInfor=result;
        let coursesList=this.technologyservice.getCoursesList();
        this.SelectedCourses=coursesList.filter((course)=>{
          return course.TechnologyID==Number(result.technologyID);
 
        });
 
      })
    }
 
       
 
}
 
 