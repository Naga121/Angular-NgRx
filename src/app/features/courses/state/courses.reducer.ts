import { createReducer, on } from "@ngrx/store"; 
import { initialState } from "./courses.state";
import { showHideForm } from "./courses.actions";


export const coursesReducer = createReducer(
    initialState,
    on(showHideForm, (state, action) => ({ ...state, showForm: action.value })),
    // on(createCourseSuccess, (state, action) => (CourseAdapter.addOne(action.course, state))),
    // on(readCoursesSuccess, (state, action) => (CourseAdapter.setAll(action.courses, {...state, loaded:true}))),
    // on(updateCourseSuccess, (state, action) => (CourseAdapter.updateOne(action.course, state))),
    // on(deleteCourseSuccess, (state, action) => (CourseAdapter.removeOne(action.id, state))),
)