// כל הקריאות api כל הסוגים

import apiSlice from './apiSlice';

const addToCartApiSlice = apiSlice.injectEndpoints({

    endpoints: (build) => ({
        getAllShoppingCart: build.query({
            query: () => ({
                url: '/api/shopping/get',
            }),
            providesTags: ['GetCartComponent']
        }),

        addPetiphorCart: build.mutation({
            query: (productId ) => ({
                url: '/api/shopping/add',
                method: 'POST',
                body:  productId 
            }),
            invalidatesTags: ['GetCartComponent']
        }),

        deletePetiphorCart: build.mutation({
            query: ({ productId, fullDelete }) => ({
                url: '/api/shopping/delete',
                method: 'DELETE',
                body: { productId, fullDelete }

            }),
            invalidatesTags: ['GetCartComponent']
        })
    })


})

export const {
    useGetAllShoppingCartQuery,
    useAddPetiphorCartMutation,
    useDeletePetiphorCartMutation
} = addToCartApiSlice;
