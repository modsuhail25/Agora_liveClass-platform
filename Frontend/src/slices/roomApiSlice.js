import { apiSlice } from "./apiSlice";

const roomApiSlice = apiSlice.injectEndpoints({
    endpoints : (builder)=>({
        createRoom : builder.mutation({
            query : ()=>({
                url  : '/api/whiteboard/create',
                method : 'POST'
            })
        })
    })
})

export const {
    useCreateRoomMutation
} = roomApiSlice