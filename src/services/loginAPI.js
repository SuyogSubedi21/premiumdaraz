import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

 export const loginAPI = createApi({
    reducerPath: 'loginAPI',
    baseQuery:fetchBaseQuery ({baseUrl: 'https://fakestoreapi.com'}),
    endpoints:(builder) => ({
        login: builder.mutation({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials
            })
        })
    })
});


export const {useLoginMutation} = loginAPI;
