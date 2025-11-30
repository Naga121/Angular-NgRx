
import { routerReducer, RouterReducerState } from "@ngrx/router-store";
import { AUTH_STATE, ROUTER_STATE, SHARED_STATE } from "../constants";
import { authReducer } from "../core/auth/state/auth.reducer";
import { IAuthState } from "../core/auth/state/auth.state";
import { sharedReducer } from "../shared/state/shared.reducer";
import { ISharedState } from "../shared/state/shared.state";
import { ActionReducerMap } from "@ngrx/store";


export interface AppSharedState {
    [AUTH_STATE]: IAuthState,
    [SHARED_STATE]: ISharedState,
    [ROUTER_STATE]: RouterReducerState
}

export const appSharedReducer: ActionReducerMap<AppSharedState> = {
    [AUTH_STATE]: authReducer,
    [SHARED_STATE]: sharedReducer,
    [ROUTER_STATE]: routerReducer
}