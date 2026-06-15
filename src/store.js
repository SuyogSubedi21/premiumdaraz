import { productAPI } from "./services/productApi";
import { loginAPI } from "./services/loginAPI";
import { configureStore } from "@reduxjs/toolkit";
import {setupListeners} from '@reduxjs/toolkit/query';

export const store = configureStore({
    reducer: {[productAPI.reducerPath]: productAPI.reducer, [loginAPI.reducerPath]: loginAPI.reducer},
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productAPI.middleware).concat(loginAPI.middleware),
});

setupListeners(store.dispatch);