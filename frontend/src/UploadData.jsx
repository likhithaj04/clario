import React, { useState } from 'react'
import api from '../utils/api'

export default function UploadData() {
  const [file, setFile] = useState(null)

  const handleFile = (e) => {
    const selectedFile = e.target.files[0]

    console.log("Selected file:", selectedFile)

    setFile(selectedFile)

  }


  const handleSend = async (e) => {
    e.preventDefault()
    console.log("File in state:", file)

    //     if (!file) {
    //   alert("no upload file")
    //   return
    // }
    const formData = new FormData()
    formData.append('dataset', file)
    console.log([...formData.entries()])

    try {
      const res = await api.post("/app/dataset", formData)
      console.log("file sent", res);

    }
    catch (err) {
      console.log(err);

    }

    setFile(null)

  }


  return (
    <div className="relative h-screen  flex  items-center justify-center px-4 py-6 overflow-hidden bg-blue-400">

      <form onSubmit={handleSend}>
        <h1>Upload the csv, xlsx json files</h1>
        <div>
        <input type='file'
          name='dataset'
          accept=".csv,.xlsx,.json"
          onChange={handleFile}
        ></input>
        </div>
        <div className="w-full bg-transparent text-white placeholder-white/60 outline-none">
          <button type='submit'
          >Upload</button>
        </div>

      </form>

    </div>
  )
}
