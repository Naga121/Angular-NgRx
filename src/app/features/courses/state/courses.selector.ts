import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CoursesState } from "./courses.state";
import { COURSES_STATE } from "src/app/constants";
import { getQueryParams, getRouterParams } from "src/app/state/app.selectors";


// Select the feature state
const getCoursesState = createFeatureSelector<CoursesState>(COURSES_STATE);
// get the selectors
// const { selectIds, selectEntities, selectAll, selectTotal } = courseAdapter.getSelectors();

// Selector to check if courses have been loaded
// export const coursesLoaded = createSelector(getCoursesState, (state) => selectAll(state));


export const getShowForm = createSelector(getCoursesState,
    (state) => { return state.showForm }
);

// export const getCourses = createSelector(getCoursesState, (state) => selectAll(state));

// export const getCourseByIdParams = createSelector(
//     getCoursesState,
//     getRouterParams,
//     (state, params: Params) => {
//         return selectAll(state).find((course) => course.id === params['id']);
//     }
// );

// export const getCourseByIdQueryParams = createSelector(
//     getCoursesState,
//     getQueryParams,
//     (state, params: Params) => {
//         return selectAll(state).find(course => course.id === params['id']);
//     }
// );

export const SelectedCoursesLoaded = createSelector(getCoursesState,
    (state) => { return state.loaded }
);