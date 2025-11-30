import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { DefaultDataService, HttpUrlGenerator } from "@ngrx/data";
import { HttpOptions } from "@ngrx/data/src/dataservices/interfaces";
import { Update } from "@ngrx/entity";

import { Observable, map } from "rxjs";

import { ICourse } from "../models/course.model";
import { environment } from "src/environments/environment";

@Injectable({
    providedIn: 'root'
})
export class CourseDataService extends DefaultDataService<ICourse> {
    public url: string = `${environment.firebaseConfig.databaseURL}`

    constructor(http: HttpClient, httpUrlGenerator: HttpUrlGenerator) {
        super('Coourse', http, httpUrlGenerator);
    }

    public override add(entity: ICourse, options?: HttpOptions): Observable<ICourse> {
        return this.http.post<{ name: string }>(`${this.url}/courses.json`, entity).pipe(
            map(res => { return { ...entity, id: res.name } })
        );
    }

    public override delete(key: string, options?: HttpOptions): Observable<string> {
        return this.http.delete(`${this.url}/courses/${key}.json`).pipe(
            map(res => { return key; })
        );
    }

    public override getAll(options?: HttpOptions): Observable<ICourse[]> {
        return this.http.get(`${this.url}/courses.json`).pipe(map((responce) => {
            const courses: ICourse[] = [];
            for (const key in responce) {
                const course = { ...responce[key], id: key };
                course.push(course);
            }
            return courses;
        }));
    }

    public override update(update: Update<ICourse>, options?: HttpOptions): Observable<ICourse | any> {
        return this.http.put(`${this.url}/courses/${update.id}.json`, { ...update.changes });
    }
}
