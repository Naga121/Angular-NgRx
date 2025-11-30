import { inject } from "@angular/core";
import { ResolveFn } from "@angular/router";

import { CourseEntityService } from "../services/coure-entity.service";
import { first, tap } from "rxjs";

export const courseResolver: ResolveFn<boolean> = () => {
    const courseEntityService: CourseEntityService = inject(CourseEntityService);

    return courseEntityService.loaded$.pipe(
        tap(loaded=> {
            if (!loaded) {
                courseEntityService.getAll();
            }
        }),
        first()
    )
    //     const courseService: CourseService = inject(CourseService);

    //     return store.select(getRouterParams).pipe(
    //         take(1),
    //         switchMap(params => {
    //             const id = params['id'];
    //             // Id router param does not exist - return false 
    //             if (!id) return of(false);

    //             // Id route param exist - get all the courses using id
    //             return store.select(getCourses).pipe(
    //                 take(1),
    //                 switchMap(courses => {
    //                     if (courses.find(course => course.id === id)) {
    //                         // Course alredy exist in the store
    //                         return of(true)
    //                     } else {
    //                         // course doen not exist in the store
    //                         return courseService.getCourseById(id).pipe(
    //                             map((course) => {
    //                                 store.dispatch(createCourseSuccess({ course: { ...course, id } }));
    //                                 return true;
    //                             }), catchError((error) => {
    //                                 return of(false);
    //                             })
    //                         );
    //                     }
    //                 })
    //             )
    //         })
    //     );
};
