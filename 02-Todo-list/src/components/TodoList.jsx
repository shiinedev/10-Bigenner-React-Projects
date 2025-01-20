import React from 'react'

const TodoList = ({todos,onRemove}) => {

   
  return (
    <>
      {
        todos.length > 0? (
            <ul > 
            { todos.map(todo => {
                 return <li 
                 key={todo.id} 
                 className='w-full bg-gray-300 p-2 rounded flex justify-between items-center mt-2'>
                     <p>{todo.text}</p>
                     <button 
                     onClick={() => onRemove(todo.id)}
                     >
                        <i className="fa-solid fa-trash-can"></i>
                        </button>
                 </li>
             })
            }
            </ul>
        ): <p>no todos available. </p>
    }
    </>
  
   
  )
}

export default TodoList
