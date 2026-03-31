import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, addTodoAPI, deleteTodoAPI, fetchTodos, setfilter, toggleTodo, updateTodoAPI } from "./todoSlice";

function Todo() {
    const [text, setText]=useState("");
    const todos=useSelector(state => state.todo.todos)
    const dispatch=useDispatch();
    const filter=useSelector(state => state.todo.filter);
    const filteredTodos=todos.filter(todo => {
        if(filter === "completed") return todo.completed;
        if(filter === "pending") return !todo.completed;
        return true;
    })
    const handleAdd= () => {
        if(text.trim() === "") return;
        dispatch(addTodoAPI(text));                
        setText("");
    };

    const handleToDelete = (id) => {
        if(id === 0 ) return;
        dispatch(deleteTodoAPI(id));
    }

    const handleTodoUpdate = (todo) => {
        
        dispatch(updateTodoAPI({
            id:todo.id,
            text:todo.text,
            completed: !todo.completed
        }));
    }

    useEffect(()=>{
        dispatch(fetchTodos());
    },[dispatch]);

    return (
        <div>
            <h2>To Do List</h2>

            <input value={text} onChange={(e)=>setText(e.target.value)} placeholder="Enter Todo"  />
            <button onClick={handleAdd}>Add</button>

            <ul>
                {filteredTodos.map(todo => (
                    <li key={todo.id}>
                        <span onClick={() => dispatch(handleTodoUpdate(todo))} 
                        style={{textDecoration: todo.completed ? "line-through" : "none",
                            cursor:"pointer"
                        }}>{todo.text}</span>
                        <button onClick={() => handleToDelete(todo.id)}>x</button>
                    </li>
                ))}
            </ul>

            <select value={filter} 
            onChange={(e)=>dispatch(setfilter(e.target.value))}>
                <option value="all">All</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
            </select>

        </div>
    )
}
export default Todo;