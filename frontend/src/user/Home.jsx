import {useState} from 'react'
import Signup from './Signup'
import Login from './Login'
import bg from '../assets/bg.png'

export default function Home() {
 const [isSignin,setSignin]=useState(false)
  return (
    <>
    {/* <div className='w-auto h-screen flex items-center justify-center bg-lavender2  '> */}
         <div className="relative  min-h-dvh flex items-center justify-center px-4 py-6 overflow-hidden">

  {/* Background Image */}
   <img
    src={bg}
    alt="Background"
    className="absolute inset-0 w-full h-full object-cover z-0"
  />

  {/* Optional overlay */}
  <div className="absolute inset-0 bg-black/10 z-0"></div>

  {/* Login / Signup Content */}
  <div className="relative z-10">
    {isSignin ? (
      <Signup onToggle={() => setSignin(false)} />
    ) : (
      <Login onToggle={() => setSignin(true)} />
    )}
  </div>

</div>
    </>
  )
}
