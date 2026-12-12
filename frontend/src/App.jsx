import './App.css'
import {Routes,Route}  from 'react-router-dom'
import UploadData from './UploadData'
import Signup from './user/Signup'
import Login from './user/Login'
import Home from './user/Home'

function App() {

  return (
    <>
    <Routes>
      <Route path='/upload' element={<UploadData/>}/>
      <Route path='/home' element={<Home/>}/>
      {/* <Route path='/signup' element={<Signup/>}/>
       <Route path='/login' element={<Login/>}/> */}



    </Routes>
    </>
  )
}

export default App
