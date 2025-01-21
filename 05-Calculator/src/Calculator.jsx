import { useState } from "react";

const Calculator = () => {
  const [inputValue, setInputValue] = useState("");
  const display = (value) => {
    setInputValue(inputValue + value);
  };
  const calculate = () => {
    const result = eval(inputValue);
    setInputValue(result);
  };

  const clear = () =>{
    setInputValue("");
  }
  return (
   
    <div className="w-screen h-screen flex  flex-col justify-center items-center bg-slate-950 text-white">
      <h1 
      className="text-2xl font-bold  mb-3 capitalize  "
      >Calculator project</h1>
      <div className=" sm:w-100 bg-slate-900 border border-gray-500 lg:w-60 h-80 grid grid-cols-4 grid-rows-6 ">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="col-span-4  text-black text-xl font-medium leading-loose outline text-right px-2 "
        />
        <span
        onClick={ clear}
         className="bg-yellow-500  text-xl font-medium leading-loose col-span-2 text-center  border border-gray-700 cursor-pointer">
          C
        </span>
        <span
          onClick={() => display("/")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          /
        </span>
        <span
          onClick={() => display("*")}
          className="bg-gray-950 text-xl font-medium text-center border border-gray-600 cursor-pointer"
        >
          *
        </span>
        <span
          onClick={() => display("7")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          7
        </span>
        <span
          onClick={() => display("8")}
          className="bg-gray-950 text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          8
        </span>
        <span
          onClick={() => display("9")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          9
        </span>
        <span
          onClick={() => display("-")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          -
        </span>
        <span
          onClick={() => display("4")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          4
        </span>
        <span
          onClick={() => display("5")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          5
        </span>
        <span
          onClick={() => display("6")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          6
        </span>
        <span
          className="bg-gray-950  text-xl row-span-2 font-medium leading-loose pt-8 text-center border border-gray-600 cursor-pointer"
          onClick={() => display("+")}
        >
          +
        </span>
        
        <span
          onClick={() => display("1")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          1
        </span>
        <span
          onClick={() => display("2")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          2
        </span>
        <span
          onClick={() => display("3")}
          className="bg-gray-950 text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          3
        </span>
        <span
          onClick={() => display("0")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          0
        </span>
        <span onClick={() => display("00")} 
             className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
             >
                00
        </span>
        <span
          onClick={() => display(".")}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer"
        >
          .
        </span>
        <span
          onClick={() => calculate()}
          className="bg-gray-950  text-xl font-medium leading-loose text-center border border-gray-600 cursor-pointer  "
        >
          =
        </span>
      </div>
    </div>
  );
};

export default Calculator;
