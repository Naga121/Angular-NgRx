import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";

import { Observable } from "rxjs";

import { ICourse } from "../../models/course.model";
import { showHideForm } from "../../state/courses.actions";
import { getShowForm } from "../../state/courses.selector";
import { AppSharedState } from "src/app/state/app.state";
import { CourseEntityService } from "../../services/coure-entity.service";

@Component({
  selector: 'app-courses',
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent {
  public courses$: Observable<ICourse[]> | null = null;
  public showForm$: Observable<boolean> | null = null;

  constructor(private store: Store<AppSharedState>, private router: Router, private courseEntityService:CourseEntityService) { }

  public ngOnInit() {
    this.showForm$ = this.store.select(getShowForm); 
    this.courses$ = this.courseEntityService.entities$;   
  }

  public showCreateForm() {
    this.router.navigateByUrl('courses?edit=false');
    this.store.dispatch(showHideForm({ value: true }));
  }
}
