import{ createSlice } from "@reduxjs/toolkit"

let initialState = {
    tasks:[]
}
const dotoSlice = createSlice({
    name:"todo" ,
    initialState,
    reducers:{
        addTodo(state,action){
            state.tasks.push(
                {
                    id: Date.now(),
                    task:action.payload,
                    isCompleate: false
                }
            )
        },
        removeTodo(state,action){
            state.tasks = state.tasks.filter(task=> task.id != action.payload)
        },
        toggleTodo(state, action){
           let task = state.tasks.find(t=> t.id==action.payload)
           if(task){
              task.isCompleate= !task.isCompleate
           }
          
        }
    }
})


export const {addTodo,removeTodo,toggleTodo}  = dotoSlice.actions
export default dotoSlice.reducer