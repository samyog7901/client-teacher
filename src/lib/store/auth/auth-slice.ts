import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAuthData, IAuthInitialData, IAuthLoginData } from "./auth-type";
import { Status } from "@/lib/global/types/global-types";
import api from "@/lib/global/http/api";
import { AppDispatch } from "../store";
import teacherApi from "@/lib/global/http/api";

const initialState:IAuthInitialData = {
    status : Status.LOADING,
    authData : null
}

const authSlice = createSlice({
    name : "authSlice",
    initialState,
    reducers : {
        setStatus(state:IAuthInitialData,action:PayloadAction<Status>){
            state.status = action.payload
        },

        setAuthData(state:IAuthInitialData,action:PayloadAction<IAuthData>){
            state.authData = action.payload
        }
    }

})

export const {setAuthData,setStatus} = authSlice.actions
export default authSlice.reducer

// API INTEGRATION
export function teacherLogin(data:IAuthLoginData){
    return async function teacherLoginThunk(dispatch:AppDispatch){
        try{
            const response = teacherApi.post("/login",data)
            if((await response).status === 201){
                dispatch(setStatus(Status.SUCCESS))
                ;(await response).data.data && (setAuthData((await response).data.data))
            }else{
                dispatch(setStatus(Status.ERROR))
            }

        }catch(error){
            dispatch(setStatus(Status.ERROR))
        }
    }
}