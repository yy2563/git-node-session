// כל הקריאות api כל הסוגים
import apiSlice from './apiSlice';


const userApiSlice = apiSlice.injectEndpoints({
    endpoints: (build) => ({
        login: build.mutation({
            query: (user) => ({
                url: '/api/login',
                method: 'POST',
                body: user,
            }),

            invalidatesTags: ['user']
        }),

        register: build.mutation({
            query: (newUser) => ({
                url: '/api/register',
                method: 'POST',
                body: newUser,
            }),

            invalidatesTags: ['newUser']
        }),

    })

})
export const { useLoginMutation, useRegisterMutation } = userApiSlice;
