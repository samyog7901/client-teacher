import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./auth/auth-slice"

const store = configureStore({
    reducer : {
        auth : authSlice
    }
})
export default store

export type AppDispatch = typeof store.dispatch //useDispatch lai type dina chainxa
export type RootState = ReturnType<typeof store.getState>