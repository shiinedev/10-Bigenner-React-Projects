import {useState} from 'react'

const FormValidation = () => {
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [confirmPassword,setConfirmPassword] = useState("");

    const [errorName,setErrorName] = useState("");
    const [errorEmail,setErrorEmail] = useState("");
    const [errorPassword,setErrorPassword] = useState("");
    const [errorConfirmPassword,setErrorConfirmPassword] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
      
        if(!name.trim()){
            setErrorName("please Enter Your name!");
           
         }else{
            setErrorName("");
         }
         if(!email.trim()){
            setErrorEmail("please Enter Your email!");
        
         }else{
            setErrorEmail("");
         }
         if(password.trim().length < 8){
            setErrorPassword("password must be 8 character!");
            
         }else{
            setErrorPassword("");
         }
         if(confirmPassword.trim() !== password.trim() ){
            setErrorConfirmPassword("confirmPassword  didn`t matched!");
          
         }else{
            setErrorConfirmPassword("");
         }

        
    }


    const clear = () =>{
        setName("")
        setEmail("")
        setPassword("")
        setConfirmPassword("")
    }
    
  return (
    <div className='bg-slate-100 w-screen h-screen flex flex-col justify-center items-center'>
        <h1 className='text-2xl font-bold mb-2'>Form Validation</h1>
        <form onSubmit={handleSubmit} className='bg-gray-200  w-80 mx-2   py-3 px-2 flex flex-col items-center rounded border border-gray-500 gap-1'>
            <div className='flex flex-col  w-full'>
            <input 
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder='Enter Your Name'
          className={`w-full p-2 rounded mb-1  ${errorName ? "outline outline-red-500" :"  outline-green-500"} `}
           />
           <p className='text-red-500 text-base '>{errorName && errorName}</p>
            </div>
         <div className='flex flex-col  w-full'>
         <input 
           type="email" 
           value={email}
           onChange={e => setEmail(e.target.value)}
           placeholder='Enter Your Email'
            className={`w-full p-2 rounded mb-1 ${errorEmail ? "outline outline-red-500" :"  outline-green-500"} `}
            />
            <p className='text-red-500 text-base' >{errorEmail && errorEmail}</p>
         </div>
       
         <div  className='flex flex-col w-full'>
         <input 
           type="password" 
           value={password}
           onChange={e => setPassword(e.target.value)}
           placeholder='Enter Your Password'
            className={`w-full p-2 rounded mb-1 ${errorPassword ? "outline outline-red-500" :"  outline-green-500"} `}
            />
            <p className='text-red-500 text-base '>{errorPassword && errorPassword}</p>
         </div >
         <div  className='flex flex-col items-center  w-full'>
         <input 
           type="password" 
           value={confirmPassword}
           onChange={e => setConfirmPassword(e.target.value)}
           placeholder='Confirm Your Password'
            className={`w-full p-2 rounded mb-1 ${errorConfirmPassword ? "outline outline-red-500" :"  outline-green-500"} `}
            />
            <p className='text-red-500 text-base'>{errorConfirmPassword && errorConfirmPassword}</p>
         </div>
          
    <button className='bg-slate-950 text-white w-full text-center border-none py-1 capitalize  text-xl rounded'>submit</button>
        </form>
      
    </div>
  )
}

export default FormValidation
