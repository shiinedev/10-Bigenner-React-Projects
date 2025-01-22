import { useState } from "react";

const Accordions = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="lg:w-96  mx-2 bg-zinc-800 flex flex-col cursor-pointer justify-center items-center rounded border border-gray-700  p-3" 
    key={Date.now()}
    >

      <div className="text-gray-200 flex justify-between items-center mb-2" onClick={handleOpen} >
          <span className="text-base text-gray-400"> {question}</span>
          <button className="text-2xl font-bold cursor-pointer ">{isOpen ? "-" : "+"}</button>
        </div>
   
        <p className="text-gray-100  font-light text-base">{isOpen && answer}</p>
     
       
      </div>
     
 
  );
};

export default Accordions;
