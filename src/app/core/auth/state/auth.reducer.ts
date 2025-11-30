import { createReducer, on } from "@ngrx/store"
import { initialState } from "./auth.state"
import { loginSuccess, logout, signupSuccess } from "./auth.actions"

export const authReducer = createReducer(
    initialState,
    on(loginSuccess, (state, action) => ({ ...state, user: action.user })),

    on(signupSuccess, (state, action) => ({ ...state, user: action.user })),
    
    on(logout, (state) => ({ ...state, user: null }))
)