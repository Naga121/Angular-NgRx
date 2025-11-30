import { Component } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { Store } from "@ngrx/store";

import { Subscription } from "rxjs";

import { CourseEntityService } from "../../services/coure-entity.service";
import { CourseService } from "../../services/course.service";
import { showHideForm } from "../../state/courses.actions";
import { ICourse } from "src/app/features/courses/models/course.model";
import { getQueryParams } from "src/app/state/app.selectors";
import { AppSharedState } from "src/app/state/app.state";

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.component.html',
  styleUrls: ['./add-course.component.css']
})
export class AddCourseComponent {
  public course: ICourse = null;
  public courseForm: FormGroup;
  public courseId: string = '';
  public editMode: boolean = false;
  public editModeSubscription: Subscription;
  public selectedCourseSunscription: Subscription;
  public selectedImage: File | null = null;

  constructor(private store: Store<AppSharedState>, private courseService: CourseService, private courseEntityService: CourseEntityService) { }

  public hideCreateForm() {
    this.store.dispatch(showHideForm({ value: false }));
  }

  public init() {
    this.courseForm = new FormGroup({
      title: new FormControl(null, [Validators.required, Validators.minLength(6), Validators.maxLength(100)]),
      description: new FormControl(null, [Validators.required, Validators.minLength(10), Validators.maxLength(5000)]),
      author: new FormControl(null, [Validators.required]),
      price: new FormControl(null),
      image: new FormControl(null)
    })
  }

  public ngOnDestroy(): void {
    this.editModeSubscription.unsubscribe();
    this.selectedCourseSunscription.unsubscribe();
  }

  public ngOnInit() {
    this.editModeSubscription = this.store.select(getQueryParams).subscribe((params) => {
      this.courseId = params['id'];
      this.editMode = JSON.parse(params['edit']);
    });
    this.init();
    this.subscribeToSelectedcourse()
  }

  public async onCreateOrUpdateCourse() {
    if (!this.courseForm.valid) { return; }

    if (this.editMode) {
      const url = await this.courseService.uploadImage(this.selectedImage);
      const imagePath = url ? url : this.courseForm.value.image;
      this.courseForm.patchValue({ image: imagePath });
      const updatedCourse: ICourse = {
        id: this.course.id,
        title: this.courseForm.value.title,
        description: this.courseForm.value.description,
        author: this.courseForm.value.author,
        price: +this.courseForm.value.price,
        image: this.courseForm.value.image
      }
      this.courseEntityService.update(updatedCourse);
    } else {
      //Create a new course on button click
      const url = await this.courseService.uploadImage(this.selectedImage);
      this.courseForm.patchValue({ image: url });
      const course: ICourse = this.courseForm.value;
      this.courseEntityService.add(course);
    }
    this.store.dispatch(showHideForm({ value: false }));
  }

  public onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedImage = file;
      const fileNameSpan = document.querySelector('.file-name');
      if (fileNameSpan) {
        fileNameSpan.textContent = file.name;
      }
    }
  }

  public showAuthorValidationerrors() {
    const authorControl = this.courseForm.get('author');
    if (authorControl.touched && !authorControl.valid) {
      if (authorControl.errors['required']) {
        return 'Author is a required field.';
      }
    }
    return '';
  }

  public showDescriptionValidationerrors() {
    const descriptionControl = this.courseForm.get('description');
    if (descriptionControl.touched && !descriptionControl.valid) {
      if (descriptionControl.errors['required']) {
        return 'Description is a required field.';
      }
      if (descriptionControl.errors['minlength']) {
        return 'Description must be at least 10 charachters.';
      }
      if (descriptionControl.errors['maxlength']) {
        return 'Description cannot be more than 5000 charachters.';
      }
    }
    return '';
  }

  public showTitleValidationerrors() {
    const titleControl = this.courseForm.get('title');
    if (titleControl.touched && !titleControl.valid) {
      if (titleControl.errors['required']) {
        return 'Title is a required field.';
      }
      if (titleControl.errors['minlength']) {
        return 'Title must be at least 6 charachters.';
      }
      if (titleControl.errors['maxlength']) {
        return 'Title cannot be more than 100 charachters.';
      }
    }
    return '';
  }

  public subscribeToSelectedcourse() {
    // this.selectedCourseSunscription = this.courseEntityService.entities$.subscribe(courses => {
    //   this.course = courses.find(course => course.id === this.courseId);
    // })

    this.selectedCourseSunscription = this.courseEntityService.entities$.subscribe(courses => {
      this.course = courses.find(course => course.id === this.courseId)
    });

    if (this.editMode && this.course) {
      this.courseForm.patchValue(this.course)
    } else {
      this.courseForm.reset();
    }
  }
}
