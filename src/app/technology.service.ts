import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TechnologyService {

  getTechnology(){
    return [
      {
        TechnologyID:1,
        TechnologyName:"Cloud Service",

      },
      {
        TechnologyID:2,
        TechnologyName:"Cybersecurity Service",

      },
    ];
  }
    getCoursesList(){
      return [
        {
          TechnologyID:1,
          CourseDuration: "two months",
          CourseLocation:"Hyderabad",
          Information: "This couse gives full knowledge on cloud services"
      
        },
        {
          TechnologyID:2,
          CourseDuration: "Three months",
          CourseLocation:"Banglore",
          Information: "Prtects data ,networks from threats"
        },
      ];

    }

}
