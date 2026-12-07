import { useState } from 'react'
import './App.css'
import UploadData from './UploadData'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <UploadData/>
    </>
  )
}

export default App
