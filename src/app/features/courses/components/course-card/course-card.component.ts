import { Component, Input } from "@angular/core";
import { Router } from "@angular/router";
import { Store } from "@ngrx/store";

import { showHideForm } from "../../state/courses.actions";
import { ICourse } from "src/app/features/courses/models/course.model";
import { AppSharedState } from "src/app/state/app.state";
import { CourseEntityService } from "../../services/coure-entity.service";

@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {
  @Input() public course: ICourse | null = null;

  constructor(private store: Store<AppSharedState>, private router: Router, private courseEntityService: CourseEntityService) { }

  public onCourseEdit() {
    this.store.dispatch(showHideForm({ value: true }));
    this.router.navigateByUrl(`/courses?id=${this.course.id}&edit=true`);
  }

  public onDeleteClicked() {
    const doDelete = confirm('Do you really want to delete this course?');
    if(doDelete){
      this.courseEntityService.delete(this.course.id);
    }    
  }

  public showDetailsClicked() {
    this.router.navigate(['courses', 'course', this.course.id])
  }
}
