import {useState} from 'react'
import './index.css'

const ColorToggler = () => {
    const [backgroundColor,setBackgroundColor] = useState("white");
    const [textColor,setTextColor] = useState ("black");
    const handleOnClick = () =>{
        setBackgroundColor(backgroundColor === "white"? "#1b1b1b":"white");
        setTextColor(textColor === "white"? "#1b1b1b": "white");        
    }
  return (
    <div 
    style={{
        backgroundColor , 
        color:textColor,
       
        }}>
      <button style={
        { backgroundColor ,color:textColor , border:`2px solid ${textColor}`}
      } 
      onClick={handleOnClick}
      >{backgroundColor === "white" ? "Dark Theme ":" White Theme"} </button>
      <h1>welcome to A Real World....</h1>
    </div>
  )
}

<style>

</style>

export default ColorToggler
