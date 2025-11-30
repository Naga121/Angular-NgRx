import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { SigninComponent } from "./auth/components/signin/signin.component";
import { SignupComponent } from "./auth/components/signup/signup.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule, Routes } from "@angular/router";


const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: SigninComponent },
  { path: 'signup', component: SignupComponent },
]

@NgModule({
  declarations: [
    SigninComponent,
    SignupComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routes),
  ],
  exports: []
})
export class CoreModule { }