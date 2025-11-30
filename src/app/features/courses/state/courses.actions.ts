import { Update } from "@ngrx/entity";
import { createAction, props } from "@ngrx/store";
import { ICourse } from "src/app/features/courses/models/course.model";


export const showHideForm = createAction(
    '[courses] show form', 
    props<{ value: boolean }>()
);

// export const createCourse = createAction('[courses] create course', props<{ course: ICourse }>());
// export const createCourseSuccess = createAction('[courses] create course success', props<{ course: ICourse }>());

// export const readCourses = createAction('[courses] read courses');
// export const readCoursesSuccess = createAction('[courses] read courses success', props<{ courses: ICourse[] }>());

// export const updateCourse = createAction(
//     '[courses]update course',
//     props<{ course: ICourse }>()
// );

// export const updateCourseSuccess = createAction(
//     '[courses] update course success',
//     props<{ course: Update<ICourse> }>()
// );

// export const deleteCourse = createAction('[courses] delete course', props<{ id: string }>());
// export const deleteCourseSuccess = createAction('[courses] delete course success', props<{ id: string }>());

