import { Component } from "@angular/core";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";

import { Observable, exhaustMap, of } from "rxjs";

import { CourseEntityService } from "../../services/coure-entity.service";
import { ICourse } from "src/app/features/courses/models/course.model";
import { getRouterParams } from "src/app/state/app.selectors";
import { AppSharedState } from "src/app/state/app.state";

@Component({
  selector: 'app-course-deatils',
  templateUrl: './course-deatils.component.html',
  styleUrls: ['./course-deatils.component.css']
})
export class CourseDeatilsComponent {
  public id: string | null = null;
  public selectedCourse$: Observable<ICourse> | null = null;

  constructor(private store: Store<AppSharedState>, private router: Router, private courseEntityService: CourseEntityService) { }

  public OnBackToCourses() {
    this.router.navigate(['/courses']);
  }

  public ngOnInit(): void {
    this.store.select(getRouterParams).subscribe((params) => {
      const id = params['id'];
      this.selectedCourse$ = this.courseEntityService.entities$.pipe(
        exhaustMap(courses => {
          const selectedCourse = courses.find(course => course.id === id);
          return of(selectedCourse)
        })
      )
    });
  }
}
