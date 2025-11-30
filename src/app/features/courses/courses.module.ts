import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule, Routes } from "@angular/router";
import { EntityDataService, EntityDefinitionService, EntityMetadataMap } from "@ngrx/data";
import { EffectsModule } from "@ngrx/effects";
import { StoreModule } from "@ngrx/store";

import { COURSES_STATE } from "../../constants";
import { AddCourseComponent } from "./components/add-course/add-course.component";
import { CourseCardComponent } from "./components/course-card/course-card.component";
import { CourseDeatilsComponent } from "./components/course-deatils/course-deatils.component";
import { CoursesComponent } from "./components/courses/courses.component";
import { courseResolver } from "./resolvers/course.resolver";
import { CourseDataService } from "./services/course-data.service";
import { coursesReducer } from "./state/courses.reducer";
import { authGuard } from "src/app/core/auth/services/auth.guard";
import { SelectedCourseId, sortByTitle } from "src/app/shared/utils/course.utils";



const courseEntityMetadata: EntityMetadataMap = {
  Course: {
    sortComparer: sortByTitle,
    selectId: SelectedCourseId,
    entityDispatcherOptions: {
      optimisticUpdate: false,
      optimisticDelete: false,
    }
  },
  Lesson: {}
 
};
const routes: Routes = [
  {
    path: '', component: CoursesComponent, canActivate: [authGuard],
    resolve: { resolver: courseResolver }
  },
  {
    path: 'course/:id', component: CourseDeatilsComponent, canActivate: [authGuard],
    resolve: { resolver: courseResolver }
  }
];

@NgModule({
  declarations: [
    CoursesComponent,
    AddCourseComponent,
    CourseCardComponent,
    CourseDeatilsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
    EffectsModule.forFeature([]),
    StoreModule.forFeature(COURSES_STATE, coursesReducer),
  ],
  providers: [
    CourseDataService
  ]
})
export class CoursesModule {
  constructor(eds: EntityDefinitionService, entityDataService: EntityDataService, courseDataService: CourseDataService) {
    eds.registerMetadataMap(courseEntityMetadata);
    entityDataService.registerService('Course', courseDataService)

  }
}
