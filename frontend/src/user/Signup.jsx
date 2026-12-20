import React, { useState } from 'react'
import api from '../../utils/api'
import signin from '../assets/signinbg.png'
import { useNavigate } from 'react-router-dom';

export default function Signup({ onToggle }) {
       const navigate=useNavigate();
  
  const [userdata, setUserdata] = useState({
    username: "",
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("clicked");
    try {
      const { username, email, password } = userdata

      if (!username || !email || !password) {
        alert("Missing fields")
      }
      console.log(userdata);

      const res = await api.post("/user/signup", userdata)
      console.log(res);
        navigate("/upload");

      alert(`${username}, ${res.data.message}`)
    }
    catch (err) {
      console.log(err);
    }

  }

  const handleChange = (event) => {
    setUserdata((currData) => ({
      ...currData,
      [event.target.name]: event.target.value
    }));
  };

  return (
    <div className="
    w-full max-w-sm sm:max-w-md md:max-w-6xl mx-auto
    my-10 sm:my-10
    p-4 sm:p-6
    flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8
    border  border-none rounded-xl bg-rose2
    ring-periwinkle shadow-xl shadow-blue-950
  
  "
    >
      <div className='w-75'>
        <img src={signin}></img>
      </div>
      <form onSubmit={handleSubmit}
        className='w-full md:p-10 flex flex-col md:flex-1 md:gap-7'>

        <div>  <p className='font-bold text-2xl text-white'>Create Account!</p>
          <p className='font-light text-white'>Get Started with Clario</p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 backdrop-blur-md shadow-lg focus-within:border-white/40 focus-within:bg-white/15 transition">
          <input type='text'
            name='username'
            placeholder='add your name...'
            onChange={handleChange}
            value={userdata.username}
            className="w-full bg-transparent text-white placeholder-white/60 outline-none"

          ></input>
        </div>

        <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 backdrop-blur-md shadow-lg focus-within:border-white/40 focus-within:bg-white/15 transition">
          <input type='text'
            name='email'
            placeholder='add your email...'
            onChange={handleChange}
            value={userdata.email}
            className="w-full bg-transparent text-white placeholder-white/60 outline-none"

          ></input>
        </div>


        <div className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 backdrop-blur-md shadow-lg focus-within:border-white/40 focus-within:bg-white/15 transition">
          <input type='text'
            name='password'
            placeholder='add your password...'
            onChange={handleChange}
            value={userdata.password}
            className="w-full bg-transparent text-white placeholder-white/60 outline-none"

          ></input>
        </div>
        <button type='submit'
          className='border rounded-2xl bg-amber-50 p-2 '
        >Signup</button>

        <p className="text-blackcream  text-white text-sm sm:text-base">
          ALready have an account?
          <button
            type="button"
            onClick={onToggle}
            className="cursor-pointer font-bold text-white underline ml-1 md:hover:scale-110 inline-block transition"
          >
            Login
          </button>
        </p>

      </form>
    </div>
  )
}
