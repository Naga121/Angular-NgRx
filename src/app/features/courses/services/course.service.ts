import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Store } from '@ngrx/store';
import { map, Observable } from 'rxjs';
import { ICourse } from '../models/course.model';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  url: string = `${environment.firebaseConfig.databaseURL}`;

  constructor(private store: Store, private http: HttpClient, private firebaseStorage: AngularFireStorage) { }

  async uploadImage(image: File) {
    if (image) {
      const path = 'courses/images' + Date.now() + '_' + image.name;
      const uploadTaks = await this.firebaseStorage.upload(path, image);
      return await uploadTaks.ref.getDownloadURL();
    }
    return '';
  };

  createCourse(course: ICourse): Observable<any> {
    return this.http.post<{ name: string }>(`${this.url}/courses.json`, course);
  };

  getCourses(): Observable<ICourse[]> {
    return this.http.get(`${this.url}/courses.json`).pipe(map((responce) => {
      const courses: ICourse[] = [];
      for (const key in responce) {
        const course = { ...responce[key], id: key };
        course.push(course);
      }
      return courses;
    }));
  };

  getCourseById(id: string):Observable<ICourse> {
    return this.http.get<ICourse>(`${this.url}/courses/${id}.json`);
  }

  updateCoures(course: ICourse) {
    const courseObj = {
      [course.id]: {
        title: course.title,
        description: course.description,
        author: course.author,
        price: course.price,
        image: course.image
      }
    }
    return this.http.patch(`${this.url}/courses.json`, courseObj);
  }

  deleteCoures(id: string) {
    return this.http.delete(`${this.url}/courses/${id}.json`)
  }
}
