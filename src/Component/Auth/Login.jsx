import React, { useState } from 'react';

const Login = ({handelLogin}) => {


    const [email , setemail] = useState('')
    const [password , setpassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handelLogin(email,password)
       // console.log('Thank You for submission')
        //console.log('email:- ',email,'\npassword:-',password)
        setemail('')
        setpassword('')
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 rounded-xl border-emerald-600 p-20'>
                <form onSubmit={(e) => {
                    submitHandler(e)
                }} className='flex flex-col items-center justify-center'>
                    <input required 
                    value={email}
                    onChange={(e)=>{
                        setemail(e.target.value)
                    }} className='border-2 bg-transparent outline-none  border-emerald-600 text-xl py-3 px-5 rounded-full  placeholder:text-white' type="email" placeholder='Enter your Email' />
                    
                    <input required 
                    value={password}
                    onChange={(e)=>{
                        setpassword(e.target.value)
                    }} className='border-2 bg-transparent outline-none  border-emerald-600 text-xl py-3 px-5 rounded-full mt-4  placeholder:text-white' type="password" placeholder='Enter Password' />
                    <button className='border-none mt-5 outline-none bg-emerald-600 text-xl py-3 px-5 rounded-full mt-5  placeholder:text-white'>Log in</button>
                </form>
            </div>
        </div>
    )
}

export default Login