import Accordions from "./Accordions"
import Data from "./Data"

function App() {
 
console.log(Data);

  return (
  <div className="bg-zinc-900 w-screen  min-h-screen flex flex-col justify-center items-center gap-2 ">
    <h1 className="text-2xl text-white  font-bold mb-2">Faq Questions</h1>
  {
    Data &&(
      Data.map(item =>(
        <Accordions question={item.question} answer={item.answer} />
      )
   
      )
    )
  }
 
  </div>
  )
}

export default App
