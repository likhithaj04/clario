import React from 'react'
import bg from '../../src/assets/bg.png'
import Navbar from './Navbar'
import loginbg from '../assets/loginbg.png'


export default function LandingPage() {
  return (
  <div className="w-auto  min-h-screen flex flex-col  px-4 py-6 overflow-hidden">
  
    {/* Background Image */}
     <img
      src={bg}
      alt="Background"
      className="absolute inset-0 w-full h-full object-cover z-0"
    />
      <div className="w-full relative z-10">
        <Navbar/>
</div>

<div className='w-full relative flex items-center justify-evenly '>
  <div>
        <img src={loginbg} className='md:w-140 py-20'></img>
    
  </div>
  <div className=''>
    <h1 className='font-bold text-white py-5 text-3xl'>Turn messy data into meaningful insights.</h1>
    <p className='text-white'>Clario helps you clean, organize, analyze, and understand your data effortlessly.</p>
    <p className='text-white mb-5'> From scattered information to structured datasets
    </p>
          <button className='border rounded-xl border-white px-5 py-2 text-white hover:cursor-pointer hover:bg-white/40'>Get started</button>

  </div>
</div>
    </div>
  )
}
