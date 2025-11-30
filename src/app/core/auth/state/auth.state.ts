import { IUser } from "../models/user.model";

export interface IAuthState {
    user: IUser,
}

export const initialState:IAuthState= {
    user: null
}