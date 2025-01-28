import {useState,useReducer} from 'react'

const initialState = {
    name:"",
    email:"",
    password:"",
    confirmPassword:""
};

const reducer = (state,action) =>{
    switch(action.type){
        case "updateFields":
            return({...state , [action.field] : action.value});
        case "reset":
            return initialState;
        default:
            return state;
    }
}

const FormValidation = () => {
    const [state,dispatch] = useReducer(reducer,initialState);

    const [errName,setErrorName] = useState("");
    const [errEmail,setErrorEmail] = useState("");
    const [errPassword,setErrorPassword] = useState("");
    const [errConfirmPassword,setErrorConfirmPassword] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
   
        if(state.name.trim()){
            setErrorName("");
        }else{
            setErrorName("please enter your name!")
        }
        if(state.email.trim()){
            setErrorEmail("");
        }else{
            setErrorEmail("email is required!")
        }

        if(state.password.trim() && state.password.length >= 8){
           
            setErrorPassword("")
        }else{
            
            setErrorPassword("password must be 8 characters!")
        }
        if(state.confirmPassword.trim() !== state.password){
            setErrorConfirmPassword("password didn`t matched!")

        }else{
            setErrorConfirmPassword("")
        }


        if(state.name.trim() && state.email.trim() && state.password.trim() && state.confirmPassword.trim() === state.password.trim()){
            alert("successfully user registration!");
            dispatch({type:"reset"})
        }
    }
    const handleChange = (e) =>{
        dispatch({type:"updateFields",
            field:e.target.name,
            value:e.target.value
        })
    }
  return (
    <div className='bg-gray-100 h-screen w-screen flex justify-center items-center'>
      <form
       onSubmit={handleSubmit}
       className='bg-gray-200 w-80 flex flex-col justify-center items-center p-4 border border-gray-300 rounded'
      >
        <h1 className='text-2xl font-bold mb-3'>Form Validation</h1>
        <div className='w-full flex flex-col gap-1 justify-center mb-2'> 
            <input 
            type="text" 
            name='name'
            value={state.name}
            onChange={handleChange}
            placeholder='Enter Your Name'
            className='w-full rounded py-1 px-2  bg-gray-50'
            />
            <p className={`text-base ${errName && "text-red-500"}`}>{errName}</p>
        </div>
        <div className='w-full flex flex-col gap-1 justify-center mb-2'>
            <input 
            name="email"
            type="email" 
            value={state.email}
            onChange={handleChange}
            placeholder='Enter Your Email'
            className='w-full rounded py-1 px-2  bg-gray-50'
            />
            <p className={`text-base ${errEmail && "text-red-500"}`}>{errEmail}</p>
        </div>
        <div className='w-full flex flex-col gap-1 justify-center mb-2'> 
            <input 
            name='password'
            type="password" 
            value={state.password}
            onChange={handleChange}
            placeholder='Enter Your password'
            className='w-full rounded py-1 px-2  bg-gray-50'
            />
            <p className={`text-base ${errPassword && "text-red-500"}`}>{errPassword}</p>
        </div>
        <div className='w-full flex flex-col gap-1 justify-center mb-2'> 
       
            <input 
            name='confirmPassword'
            type="password" 
            value={state.confirmPassword}
            onChange={handleChange}
            placeholder='ConfirmPassword Your Password'
            className='w-full rounded py-1 px-2  bg-gray-50'
            />
            <p className={`text-base ${errConfirmPassword && "text-red-500"}`}>{errConfirmPassword}</p>
        </div>
        <button className='bg-blue-500 w-full py-2 text-center border-none rounded cursor-pointer text-white font-bold'>Submit</button>
      </form>
    </div>
  )
}

export default FormValidation
