import {createApi,fetchBaseQuery} from '@reduxjs/toolkit/query/react';
export const productAPI = createApi({
    reducerPath: 'productAPI',
    baseQuery:fetchBaseQuery ({baseUrl: 'https://dummyjson.com'}),
    endpoints:(builder) => ({
        getProducts: builder.query({
            query: ({ limit = 12, skip = 0 } = {}) => `/products?limit=${limit}&skip=${skip}`
        }),
        getProductsById: builder.query({
            query: (id) => `/products/${id}`
        }),
        getProductsByCategory: builder.query({
            query: (category) => `/products/category/${category}`
        }),
        getSingleProduct: builder.query({
            query: (id) => `/products/${id}`
        }),
        searchProducts: builder.query({
        query: ({ searchText, limit = 12, skip = 0 }) => `/products/search?q=${searchText}&limit=${limit}&skip=${skip}`,
        }),
    }),

});

export const {useGetProductsQuery, useGetProductsByIdQuery, useGetProductsByCategoryQuery, useGetSingleProductQuery, useSearchProductsQuery} = productAPI;
