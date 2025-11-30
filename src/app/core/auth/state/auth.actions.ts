import { createAction, props } from "@ngrx/store";
import { IUser } from "../models/user.model";

export const login = createAction('[auth] login start', props<{ email: string, password: string }>());
export const loginSuccess = createAction('[auth] login success', props<{ user: IUser, redirect: boolean }>());

export const signup = createAction('[auth] signup', props<{ email: string, password: string }>());
export const signupSuccess = createAction('[auth] signup success', props<{ user: IUser, redirect: boolean }>());

export const autoLogin = createAction('[auth] auto login');
export const logout = createAction('[auth] logout');