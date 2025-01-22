import React, { useState } from 'react'
import { FaSearch } from 'react-icons/fa';

const HideSearchBar = () => {
  const [openSearch , setOpenSearch] = useState(false);

  const handleOnClick = (e) =>{
    console.log(e.target);
    if(e.target.id === "container"){
      setOpenSearch(false)
    } ;
  }

  return (
    <div 
    id="container"

    className='w-screen h-screen flex flex-col justify-center items-center bg-gray-50 p-6'
    onClick={handleOnClick}
    >
      
      <h1 className='text-2xl font-bold  mb-2'>Hide Search Bar</h1>
        <div className='max-w-52 p-2 bg-gray-200  rounded border border-gray-500'>
          {openSearch ? <input type="text"
          className='px-3 py-2 rounded bg-gray-100 border border-gray-400'
        placeholder='Search '
         /> : <FaSearch onClick={() => setOpenSearch(true)} 
         className=' cursor-pointer w-6 h-4'/>
          }
        </div>
        
      
     
      
    </div>
  )
}

export default HideSearchBar
