import { createFeatureSelector, createSelector } from "@ngrx/store";
import { IAuthState } from "./auth.state";
import { AUTH_STATE } from "src/app/constants";

const authFeatureSelector = createFeatureSelector<IAuthState>(AUTH_STATE);

export const getLoggedUser = createSelector(authFeatureSelector, (state) => { return state.user });

export const getAccessToken = createSelector(authFeatureSelector, (state) => { return state.user?.accessToken; });