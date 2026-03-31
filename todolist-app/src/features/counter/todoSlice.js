import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTodos=createAsyncThunk(
    "todo/fetchTodos",
    async () => {
        const res=await fetch("http://localhost:5000/todos");        
        return res.json();
    }
)
export const addTodoAPI=createAsyncThunk(
    "todo/addTodo",
    async(text) => {   
        const res = await fetch("http://localhost:5000/todos",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({text})
        });
        const data=await res.json();
        console.log(data);
        return data;
    }
);

export const deleteTodoAPI=createAsyncThunk(
    "todo/deleteTodo",
    async(id) => {
        console.log(id);
        await fetch(`http://localhost:5000/todos/${id}`, {
            method: "DELETE"
        });
        return id;
    }
);

export const updateTodoAPI=createAsyncThunk(
    "todo/updateTodo",
    async({id,text,completed}) => {
        console.log(id,text,completed);
        const res=await fetch(`http://localhost:5000/todos/${id}`,{
            method:"PUT",
            headers: {
                "Content-Type":"application/json"
            },
            body:JSON.stringify({text,completed})
        });

        const data=await res.json();
        return data;
    }
);

const todoSlice=createSlice({
    name:"todo",
    initialState:{
        todos:[],
        filter: "all",
        loading:false,
        error:null
    },
    reducers:{
        addTodo: (state,action) => {
            state.todos.push({
                id: Date.now(),
                text:action.payload,
                completed:false
            });            
        },
        deleteTodo: (state, action) => {
            state.todos=state.todos.filter(todo => todo.id !== action.payload);                   
        },
        toggleTodo: (state, action) => {
            const todo=state.todos.find(t => t.id === action.payload);
            if(todo){
                todo.completed = !todo.completed;
            }            
        },
        setfilter: (state,action) => {           
            state.filter=action.payload;
        }        
    },
    extraReducers: (builder) => {
            builder.addCase(fetchTodos.pending, (state, action) => {
                state.loading=true;
            })
            builder.addCase(fetchTodos.fulfilled, (state, action) => {
                state.loading=false;
                state.todos = action.payload;
            })
            .addCase(fetchTodos.rejected, (state,action) => {
                state.loading=false;
                state.error=action.error.message;
            })
            .addCase(addTodoAPI.fulfilled, (state, action) =>{
                state.todos.push(action.payload);
            })
            .addCase(deleteTodoAPI.fulfilled, (state,action) => {
                state.todos=state.todos.filter(
                    (todo) => todo.id !== action.meta.arg
                );
            })
            .addCase(updateTodoAPI.fulfilled, (state,action)=>{
                const index=state.todos.findIndex(
                    todo => todo.id === action.payload.id
                );

                if(index !== -1){
                    state.todos[index] = action.payload;
                }
            });
        }
});

export const {addTodo,deleteTodo,toggleTodo,setfilter} =todoSlice.actions;
export default todoSlice.reducer;