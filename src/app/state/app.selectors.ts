import { RouterReducerState } from '@ngrx/router-store';
import { createFeatureSelector, createSelector } from '@ngrx/store';
import { RouterStateUrl } from '../core/auth/services/custom-router-serializer';
import { ROUTER_STATE } from '../constants';

export const getRouterState  = createFeatureSelector<RouterReducerState<RouterStateUrl>>(ROUTER_STATE);

export const getRouterParams = createSelector(getRouterState, (router)=>{
    return router.state.params;
});

export const getQueryParams = createSelector(getRouterState, (router)=>{
    return router.state.queryParams;
});

export const getRouterUrl = createSelector(getRouterState, (router)=>{
    return router.state.url;
});