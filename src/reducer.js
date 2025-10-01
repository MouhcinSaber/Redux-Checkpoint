import { createSlice } from '@reduxjs/toolkit'
import React from 'react'

const initialState = {
    tasks: []
}


const taskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {
        getTasks: (state, action) => {
            state.blogs = action.payload
        },
        createTask: (state, action) => {
            state.tasks = [
                ...state.tasks, action.payload
            ]
        },
        editTask: (state, action) => {
            state.tasks.map(modify => {
                if(modify.id == action.payload.id) {
                    modify.description = action.payload.description
                }
            })
        }, 


        completedTask: (state, action) => {
            state.tasks.map(modify => {
                if(modify.id == action.payload.id) {
                    modify.done = !modify.done
                }
            })
            
        }
    }
})

export const { getTasks, createTask, editTask, completedTask } = taskSlice.actions
export default taskSlice.reducer