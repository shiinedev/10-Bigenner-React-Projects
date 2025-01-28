import {useState,useEffect} from 'react'
import Data from "./TestimonialsData"
const Testimonials = () => {

    const[index,setIndex] = useState(0);
    const [currentTestimonial,setCurrentTestimonial] = useState(Data[index]);

    useEffect(()=>{
       const time =  setTimeout(() =>{
            next();
            setCurrentTestimonial(prev =>({...prev,id:prev.id+1}));
            console.log(currentTestimonial);
            
            
        },10000);

        return () => clearTimeout(time);
        
    },[currentTestimonial])

    const next = () =>{
            
            setIndex((index + Data.length -1 ) % Data.length);
            setCurrentTestimonial(Data[index]);
       
        
       
    }
    const prev = () =>{
   
            setIndex((index + Data.length -1 ) % Data.length);
            setCurrentTestimonial(Data[index]);

    }
    

  return (
    <div className='w-screen h-screen flex flex-col justify-center items-center bg-gray-50 '>
        <h1 className='text-2xl font-bold text-gray-800 mb-3'> Testimonials </h1>
        {
            currentTestimonial &&(
                <div className='w-96 bg-gray-100 p-3 rounded border'>
                    <p className='text-sm font-normal  text-gray-600 mb-2'>"{currentTestimonial.text}"</p>
                    <h4 className='text-xl font-medium text-center mb-2'>- {currentTestimonial.author}</h4>
                    <div className='flex justify-between items-center'>
                        <button
                        onClick={prev}
                         className='bg-teal-600 px-3 py-1 rounded text-center text-xl font-light  text-white hover:bg-teal-700'>prev</button>
                        <button 
                        onClick={next}
                        className='bg-teal-600 px-3 py-1 rounded text-center text-xl font-light  text-white hover:bg-teal-700'>next</button>
                    </div>
                </div>
      
            )
        }
        
    </div>
  )
}

export default Testimonials
