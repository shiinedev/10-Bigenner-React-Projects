import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  document.title = "Counter"

  const increment = () =>{
    setCount(count +1);
  }
  const decrement = () =>{
    setCount(count -1);
  }
  return (
    <div className="w-screen h-screen bg-gray-900 flex justify-center items-center">
      <div className="min-w-96 flex flex-col items-center justify-center gap-2  bg-gray-900 border border-t-gray-100  p-10 shadow-md">
        <h1 className="text-gray-400 text-4xl font-bold">Counter</h1>
        <h4 className="text-gray-400 text-2xl font-bold">Count : {count}</h4>
        <div className="flex items-center gap-2">
          <button
          disabled={count < 1}
           onClick={ decrement}
           className="bg-green-500 py-1 px-3 rounded text-white text-xl font-bold hover:bg-green-600">
            -
          </button>
          <button 
          onClick={increment}
          className="bg-blue-500 py-1 px-3 rounded text-xl font-bold text-center  hover:bg-blue-600 ">
            +
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
