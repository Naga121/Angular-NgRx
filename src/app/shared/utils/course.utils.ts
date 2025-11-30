import { ICourse } from "src/app/features/courses/models/course.model";

export function SelectedCourseId(course: ICourse) {
    return course.id 
}

export function sortByTitle(a:ICourse, b:ICourse){
    return a.title.localeCompare(b.title); 
}
