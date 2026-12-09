import { useState } from 'react'
import './App.css'
import {Routes,Route}  from 'react-router-dom'
import UploadData from './UploadData'
import Signup from './user/Signup'
import Login from './user/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path='/upload' element={<UploadData/>}/>
      <Route path='/signup' element={<Signup/>}/>
       <Route path='/login' element={<Login/>}/>


    </Routes>
    </>
  )
}

export default App
