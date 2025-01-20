
import {useState} from 'react'
import TodoList from './TodoList';

const TodoForm = () => {
    const [todos , setTodos] = useState([]);
    const [todo , setTodo] = useState("");
    const addTodo = () =>{
        if(todo.trim()){
            const newTodo = {
                id: Date.now(),
                text:todo,
                isCompleted:false
            }
            setTodos([...todos,newTodo])
            setTodo("")
        }
        
    }
    const removeTodo = (id) =>{
        const updateTodos = todos.filter(todo => todo.id !== id);
        console.log(updateTodos);
        
        setTodos(updateTodos)
    }
  return (
    <div className='bg-gray-400 w-96 p-6 rounded '>
        <h1 className='text-2xl font-bold mb-2'>Todo List</h1>
      <div className='flex items-center gap-2 mb-2'>
        <input type="text" 
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder='Enter new Todo'
        className='flex-1 p-1 rounded'
         />
         <button 
         className='bg-black py-1 px-2 rounded text-white  hover:bg-gray-800 '
         onClick={addTodo}
         >Add </button>
      </div>
      <TodoList todos={todos} onRemove={removeTodo} />
    </div>
  )
}

export default TodoForm
