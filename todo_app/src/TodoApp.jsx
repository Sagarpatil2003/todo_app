import { useSelector, useDispatch } from "react-redux"
import  {addTodo,removeTodo,toggleTodo} from './redux/todoRedux/todoSlice'
import { useState } from "react"



export function Task(){
    let [text,setText] = useState("")
    let todo = useSelector(state=>state.todo.tasks)
    let dispatch = useDispatch()
 console.log(todo)
    function add(){
        if(!text.trim()) return
        dispatch(addTodo(text))
        setText("")
    }
    
    return(
        <>
            <input 
            type="text" 
            value={text}
            onChange={(e)=>setText(e.target.value)}
            placeholder="add task"
            />
          <button onClick={()=> add()}>Add</button>
          
          <h1>list of task</h1>
          {todo.map(t=>(
            <ul key={t.id}>
                <li>{t.task}</li>
                   <input
                    type="radio"
                    checked={t.isCompleate}
                    onClick={() => dispatch(toggleTodo(t.id))}
                  />
               <button onClick={()=>dispatch(removeTodo(t.id))}>delete</button>
            </ul>
          ))}

        </>
    )
}