import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ISharedState } from "./shared.state";
import { SHARED_STATE } from "src/app/constants";


const getSharedState = createFeatureSelector<ISharedState>(SHARED_STATE);

export const getIsLoading = createSelector(getSharedState, (state)=>{ return state.isLoading});
export const getError = createSelector(getSharedState, (state)=>{ return state.error});

