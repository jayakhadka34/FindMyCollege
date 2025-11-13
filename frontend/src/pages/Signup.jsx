import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'


const Signup= async() => {
    const navigate= useNavigate()
    const [email,setEmail]=useState("")
    const [password, setPassword]=useState("")

    const handleSubmit= async(e)=>{
      e.preventDefault()
    }

// try {
//   const response= await axios.post("http://localhost:5001/api/auth/signup",{
// email,password

//   })
//   console.log(response.data)
//   alert(response.data.message)
// } catch (error) {
//   console.log("Error sending data:",error)
// }




  return (
    <div className=' modal-box bg-white  w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-4xl grid mx-auto mt-10   '>


{/* <h1 className='text-2xl font-semibold mx-auto'>Clothify</h1> */}
<h1 className='text-2xl sm:text-3xl font-semibold text-center '>Great to have you back!</h1>
<div className='max-w-md mx-auto'>
<form className='grid gap-2' onSubmit={handleSubmit}>
<div>
<label htmlFor="email" className='text-sm sm:text-lg mt-4 block '>Email</label>
<input id='email' type='text' placeholder='Enter your email'className='w-full px-3 py-2 mt-4 border border-gray-400 shadow-sm  w-full "
  />'  value={email} onChange={(e)=>setEmail(e.target.value)}></input>

</div>
<div >
<label htmlFor="email" className='text-sm sm:text-lg  '>Password</label>
<input id='email' type='text' placeholder='Enter your email'className='w-full px-3 py-2 mt-4 border border-gray-400 shadow-sm  w-full " 
  />' value={password} onChange={(e)=>setPassword(e.target.value)}></input>

</div>
<button className='bg-nudebrown mt-4 text-base sm:p-3 p-2 hover:opacity-90 transition duration-200'>SETUP YOUR ACCOUNT</button>

</form>
</div>
<div className='flex mx-auto my-5'>
    <p className='text-l'>Already got an account?
    </p>
    <p className='underline text-l' onClick={()=>navigate("/login")} >Sign in here</p>
</div>
    </div> 
  )
}

export default Signup