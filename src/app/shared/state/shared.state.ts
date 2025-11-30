

export interface ISharedState{
    isLoading : boolean,
    error:string,
}
export const initialState:ISharedState = {
    isLoading: false,
    error: '',
}