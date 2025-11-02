// כל הקריאות api כל הסוגים
import apiSlice from './apiSlice';

const productApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        getPetiphor: build.query({
            query: () => ({
                url: '/api/product/get',
                method: "GET"
            }),
            providesTags: ['GetProductcomponent']
        }),

        getByIdPetiphor: build.query({
            query: (id) => ({
                url: `/api/product/find/${id}`,
            }),
            providesTags: ['GetProductcomponent']
        }),

        addPetiphor: build.mutation({
            query: (newItem) => ({
                url: '/api/product/add',
                method: 'POST',
                body: newItem,
            }),
            invalidatesTags: ['GetProductcomponent']
        }),

        deletePetiphor: build.mutation({
            query: (id) => ({
                url: `/api/product/delete/${id}`,
                method: 'DELETE',
                // body:id
            }),

            invalidatesTags: ['GetProductcomponent']
        }),
        updatePetiphor: build.mutation({
            query: ({ id, data }) => ({
                url: `/api/product/update/${id}`,
                method: 'PUT',
                body:data,
            }),
            invalidatesTags: ['GetProductcomponent'],
        }),


    })

})

export const {
    useGetPetiphorQuery,
    useGetByIdPetiphorQuery,
    useAddPetiphorMutation,
    useDeletePetiphorMutation,
    useUpdatePetiphorMutation,
} = productApiSlice;