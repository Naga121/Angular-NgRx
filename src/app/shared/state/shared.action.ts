import { createAction, props } from "@ngrx/store";

export const setLoading = createAction('[Shared] set loading', props<{ value: boolean }>());
export const setError = createAction('[Shared] set error', props<{ message: string }>());
