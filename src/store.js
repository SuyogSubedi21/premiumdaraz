import { productAPI } from "./services/productApi";
import { loginAPI } from "./services/loginAPI";
import cartReducer from "./features/cartSlice";
import { configureStore } from "@reduxjs/toolkit";
import {setupListeners} from '@reduxjs/toolkit/query';

export const store = configureStore({
    reducer: {[productAPI.reducerPath]: productAPI.reducer, [loginAPI.reducerPath]: loginAPI.reducer, cart: cartReducer},
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(productAPI.middleware).concat(loginAPI.middleware),
});

setupListeners(store.dispatch);