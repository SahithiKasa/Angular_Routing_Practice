import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
 
@Component({
  selector: 'app-technology-test',
  templateUrl: './technology-test.component.html',
})
export class TechnologyTestComponent implements OnInit {
  testId: string | null = null;
 
  constructor(private route: ActivatedRoute) {}
 
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.testId = params.get('id');
    });
  }
}


/*Angular, paramMap is an object that contains all the route parameters from the current URL.
It is used to read values passed through the route path, like /technology/test/1.
 
You usually get it from the ActivatedRoute service.
 
 
---
 
✅ Example:
 
Route configuration:
 
{ path: 'test/:id', component: TechnologyTestComponent }
 
URL example:
 
/technology/test/1
 
Here,
:id → is a route parameter name,
1 → is its value.
 
 
---
 

 What’s happening here
 
Code	Meaning
 
this.route	Refers to the current route (ActivatedRoute object)
.paramMap	A map-like object that stores all route parameters
.subscribe(...)	Listens for parameter changes (useful when switching between links like /test/1, /test/2)
params.get('id')	Gets the value of the parameter id (like 1, 2, 3)
 
 
 
---
 
✅ Example Behavior
 
If the user navigates to:
 
/technology/test/1 → paramMap.get('id') gives "1"
 
/technology/test/2 → paramMap.get('id') gives "2"
 
/technology/test/3 → paramMap.get('id') gives "3"
 
 
 
---
 
🔍 In Simple Words
 
paramMap = a “map” (collection) of all the parameters in your route URL.
You use paramMap.get('parameterName') to read any specific one.
 
 
---*/
 
