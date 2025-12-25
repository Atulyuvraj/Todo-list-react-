import { useState } from "react";
import {v4 as uuid4} from "uuid"

export default function Todo(){
    const [todos,setTodos]=useState([{task:"sample task",id:uuid4(),isDone:false}])
    const [newTask,setnewTask]=useState(" ")

    function updateTodo(){
        setTodos((todos)=>{
             return [...todos,{task:newTask,id:uuid4(),isDone:false}]
        })
       setnewTask(" ")  }

    function addnewTask(event){
        setnewTask(event.target.value)
    }
    function delTask(id){
        setTodos((todos)=>{
           return todos.filter((todo)=>(todo.id!==id))
        })
    }
    function markAsDoneAll(){
       setTodos((todos)=>{
        return todos.map((todo)=>{
            return {...todo,isDone:true}
        })
       })
    }
    function markAsDone(id){
       setTodos((todos)=>{
        return todos.map((todo)=>{
            if(todo.id==id){
            return {...todo,isDone:true}}
            else{
                return todo;
            }
        })
       })
    }
     
    return(
        <div>
        <input  placeholder="enter a task" value={newTask} onChange={addnewTask} />
        <br></br>
        <br></br>
        <br></br>
        <button onClick={updateTodo} >Add</button>

        <h3>Todo List</h3>
        <ul>
            {todos.map((todo)=>(
                <li key={todo.id}>
                    
                    <span style={todo.isDone ? {textDecorationLine:"line-through"}:{}} >{todo.task}</span> 
                    &nbsp;&nbsp;&nbsp;
                    <button onClick={()=>{delTask(todo.id)}} >delete</button>
                    <button onClick={()=>{markAsDone(todo.id)}} >mark as done</button>
                    </li>
            ))}
        </ul>
        <button  onClick={markAsDoneAll}>mark as done all</button>
        </div>
       

    )
}