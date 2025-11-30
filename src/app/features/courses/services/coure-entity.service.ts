import { Injectable } from "@angular/core";
import { EntityCollectionServiceBase, EntityCollectionServiceElementsFactory } from "@ngrx/data";

import { ICourse } from "../models/course.model";

@Injectable({
    providedIn:'root'
})
export class CourseEntityService extends EntityCollectionServiceBase<ICourse>{
    constructor(ecsef:EntityCollectionServiceElementsFactory){
        super('Course', ecsef)
    }
}
