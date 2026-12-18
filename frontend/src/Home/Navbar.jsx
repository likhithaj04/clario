import React from 'react'

export default function Navbar() {
  return (
    <div className='w-full flex justify-between md:px-20 text-white font-semibold text-xl'>
      <div>
        Clario
      </div>
      <div className='flex gap-10'>
        <a href=''>About</a>
        <a href=''>Features</a>
        <a href=''>Upload</a>
      </div>
      <div>
        <button>Login</button>
      </div>
    </div>
  )
}
