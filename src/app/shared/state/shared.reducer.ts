import { createReducer, on } from '@ngrx/store';
import { initialState } from './shared.state';
import { setError, setLoading } from './shared.action';


export const sharedReducer = createReducer(
    initialState,
    on(setLoading, (state, action) => ({ ...state, isLoading: action.value })),
    on(setError, (state, action) => ({ ...state, error: action.message })),
)