import React, { useContext } from 'react'
import profileiImg from "../assets/Ellipse 114.png"
import cameraImg from "../assets/Group 1585.svg"
import { UserContext } from '../context/UserContext'

const Account = () => {

    const {name,email}=useContext(UserContext)

  return (
    <div className='bg-white flex flex-col justify-between items-center md:p-4 '>
        <div className='m-auto  bg-[#F7F8F9] h-screen md:w-[375px] w-full shadow-2xl border-0 rounded-2xl'>
            <h1 className=' m-auto p-4 text-3xl bg-white'>Account Settings</h1>
            <div className=' '>
                <div className='p-6'>
                    <div className='flex flex-row gap-5'>  
                        <div className='relative '>
                            <img className='' src={profileiImg} alt="img"/>
                            <img  className='absolute bottom-0 -right-1' src={cameraImg} alt="img"/>
                        </div>
                        
                        <div>
                            <h2 className='font-medium'>{name}</h2>
                            <p>{email}</p>
                        </div>
                        
                    </div>
                </div>
                <div className='p-2'>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum quasi, molestiae id placeat doloribus voluptas quibusdam, nesciunt voluptatibus ullam similique nihil sunt! Amet libero nulla natus odit suscipit soluta laboriosam.</p>
                </div>   
            </div>
            <div className="flex flex-col justify-between gap-[400px] py-4">
                <hr className="border-t-2 border-dashed border-gray-300 " />
                <hr className="border-b-2 border-dashed border-gray-300 " />
            </div>
        </div>
    </div>
  )
}

export default Account
