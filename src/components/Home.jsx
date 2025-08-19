import React from 'react'
import { useNavigate } from 'react-router'

const Home = () => {

    const navigate=useNavigate()

  return (
    <div className='md:p-4 flex items-center justify-center '>
        <div className='flex flex-col justify-end md:w-[375px] w-full shadow-2xl border-0 rounded-2xl h-screen p-4'>
            <div className='p-3'>
                <div className='md:block flex flex-col items-center'>
                    <h1 className='font-bold text-2xl'>Welcome to PopX</h1>
                    <p className='text-gray-500'>Lorem ipsum dolor sit amet,<br />consectectur adipiscing elit,</p>
                </div>
                <div className='flex flex-col gap-3 py-5'>
                    <button className='py-2 w-full bg-blue-600 text-white 'onClick={()=>navigate('/signup')}>Create Account</button>
                    <button className='py-2 w-full bg-blue-400 text-black font-medium'onClick={()=>navigate('/signin')}>Already Registered? Login</button>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Home
