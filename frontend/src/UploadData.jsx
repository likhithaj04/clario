import React, { useState } from 'react'
import api from '../utils/api'

export default function UploadData() {
  const [file,setFile]=useState(null)
  
  const handleFile = (e) => {
  const selectedFile = e.target.files[0]

  console.log("Selected file:", selectedFile)

  setFile(selectedFile)
  
}


  const handleSend=async(e)=>{
        e.preventDefault()
  console.log("File in state:", file)

//     if (!file) {
//   alert("no upload file")
//   return
// }
    const formData=new FormData()
    formData.append('dataset',file)
console.log([...formData.entries()])

      try{
    const res=await api.post("/app/dataset",formData)
    console.log("file sent",res);
    
      }
      catch(err){
        console.log(err);
        
      }

          setFile(null)

  }


  return (
    <div>
      <form onSubmit={handleSend}>
         <h1>Upload the csv, xlsx json files</h1>
         <input type='file'
         name='dataset'
          accept=".csv,.xlsx,.json"
         onChange={handleFile}
         ></input>
      <button type='submit'>Upload</button>
      </form>
     
    </div>
  )
}
