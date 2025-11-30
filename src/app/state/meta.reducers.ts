
import { ActionReducer, MetaReducer } from "@ngrx/store";
import { AppSharedState } from "./app.state";

export function logger(reducer: ActionReducer<any>): ActionReducer<any> {
    return (state, action) => {
        console.log("State before: ", state);
        console.log('Action:', action);
        // console.log('Previous State:', state);
        const nextState = reducer(state, action);
        console.log('Next State:', nextState);
        return nextState;
    }

}

// export const metaReducer: MetaReducer<AppSharedState>[] = environment.mode !== 'production' ? [logger] : [];

export const metaReducer: MetaReducer<AppSharedState>[] = [logger];